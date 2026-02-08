import { createPkceBundle, storePkce, retrievePkce, clearPkce } from "./pkce";
import { createAuthorizeUrl, createLogoutUrl } from "./urls";
import { exchangeCode, extractUser, decodeJwtClaims, isTokenExpired } from "./token";
import { storeSession, getSession, clearSession, storeState, getState, clearState } from "./session";
import { dispatchAuthKitEvent, dispatchAuthKitError } from "./events";
import type {
  AuthKitConfig,
  AuthKitUser,
  AuthKitGlobal,
  SignInOptions,
} from "./types";

(function () {
  if (typeof window === "undefined") return;

  const scriptEl = document.currentScript as HTMLScriptElement | null;
  const dataset = scriptEl?.dataset ?? {};

  const clientId = dataset.clientId;
  if (!clientId) {
    console.error("[AuthKit] Missing required data-client-id attribute.");
    return;
  }

  const redirectUri = dataset.redirectUri || window.location.origin;
  const config: AuthKitConfig = {
    clientId,
    redirectUri,
    apiBaseUrl: dataset.apiHostname
      ? `https://${dataset.apiHostname}`
      : "https://api.workos.com",
    autoCallback: dataset.autoCallback !== "false",
    requireAuth: dataset.requireAuth !== "false", // Default TRUE
    autoRedirectOnExpiry: dataset.autoRedirectOnExpiry === "true",
  };

  let currentUser: AuthKitUser | null = null;
  let currentAccessToken: string | null = null;

  const existingSession = getSession();
  if (existingSession && !isTokenExpired(existingSession.accessToken)) {
    currentUser = existingSession.user;
    currentAccessToken = existingSession.accessToken;
  } else if (existingSession) {
    // Session exists but token is expired, clear it
    clearSession();
  }

  async function signIn(opts?: SignInOptions): Promise<void> {
    const bundle = await createPkceBundle();
    storePkce(bundle);

    const url = createAuthorizeUrl(config, {
      codeChallenge: bundle.codeChallenge,
      state: bundle.state,
      screenHint: opts?.screenHint,
      loginHint: opts?.loginHint,
      organizationId: opts?.organizationId,
      invitationToken: opts?.invitationToken,
    });

    if (opts?.state) {
      storeState(opts.state);
    }

    window.location.assign(url);
  }

  async function signUp(
    opts?: Omit<SignInOptions, "screenHint">,
  ): Promise<void> {
    return signIn({ ...opts, screenHint: "sign-up" });
  }

  function signOut(opts?: { returnTo?: string }): void {
    const accessToken = currentAccessToken;

    // Clear state before dispatching event
    clearSession();
    currentUser = null;
    currentAccessToken = null;

    dispatchAuthKitEvent("signed-out", { source: 'user-action' });

    if (accessToken) {
      const claims = decodeJwtClaims(accessToken);
      const sessionId = claims?.sid as string | undefined;
      if (sessionId) {
        const url = createLogoutUrl(config, sessionId, opts?.returnTo);
        window.location.assign(url);
        return;
      }
    }

    if (opts?.returnTo) {
      window.location.assign(opts.returnTo);
    } else {
      window.location.reload();
    }
  }

  function getUser(): AuthKitUser | null {
    return currentUser;
  }

  function handleTokenExpired(): void {
    currentUser = null;
    currentAccessToken = null;
    clearSession();

    dispatchAuthKitError('session_expired', 'Access token has expired');

    if (config.autoRedirectOnExpiry) {
      signIn();
    }
  }

  function getAccessToken(): string | null {
    if (!currentAccessToken) return null;

    if (isTokenExpired(currentAccessToken)) {
      handleTokenExpired();
      return null;
    }

    return currentAccessToken;
  }

  async function handleCallback(): Promise<void> {
    const url = new URL(window.location.href);
    const code = url.searchParams.get("code");
    const stateParam = url.searchParams.get("state");
    const error = url.searchParams.get("error");
    const errorDescription = url.searchParams.get("error_description");

    // Handle OAuth error response
    if (error) {
      // Clean URL before dispatching error
      const cleanUrl = new URL(window.location.href);
      cleanUrl.search = "";
      history.replaceState({}, "", cleanUrl.toString());

      dispatchAuthKitError(
        'callback_failed',
        errorDescription || `OAuth error: ${error}`,
        { error, errorDescription }
      );
      clearPkce();
      return;
    }

    if (!code) return;

    const pkce = retrievePkce();
    if (!pkce) {
      dispatchAuthKitError(
        'pkce_expired',
        'PKCE verifier missing or expired'
      );
      return;
    }

    if (pkce.state !== stateParam) {
      dispatchAuthKitError(
        'state_mismatch',
        'State parameter mismatch',
        { expected: pkce.state, received: stateParam }
      );
      clearPkce();
      return;
    }

    try {
      const tokenResponse = await exchangeCode(config, {
        code,
        codeVerifier: pkce.codeVerifier,
      });

      const user = extractUser(tokenResponse);
      currentUser = user;
      currentAccessToken = tokenResponse.access_token;
      storeSession(tokenResponse.access_token, user);
      clearPkce();

      const customState = getState();
      if (customState) clearState();

      // Redirect to returnTo if present
      if (customState?.returnTo) {
        const returnTo = customState.returnTo as string;
        // Only allow relative URLs or same-origin URLs for security
        if (returnTo.startsWith('/')) {
          history.replaceState({}, '', returnTo);
        } else {
          try {
            const returnUrl = new URL(returnTo, window.location.origin);
            if (returnUrl.origin === window.location.origin) {
              history.replaceState({}, '', returnUrl.pathname + returnUrl.search + returnUrl.hash);
            } else {
              // External URL - just clean the current URL instead
              const cleanUrl = new URL(window.location.href);
              cleanUrl.search = "";
              history.replaceState({}, "", cleanUrl.toString());
            }
          } catch {
            // Invalid URL - just clean the current URL
            const cleanUrl = new URL(window.location.href);
            cleanUrl.search = "";
            history.replaceState({}, "", cleanUrl.toString());
          }
        }
      } else {
        // Default: just clean the URL
        const cleanUrl = new URL(window.location.href);
        cleanUrl.search = "";
        history.replaceState({}, "", cleanUrl.toString());
      }

      dispatchAuthKitEvent("signed-in", { user, state: customState, source: 'callback' });
    } catch (error) {
      // Clean URL before dispatching error
      const cleanUrl = new URL(window.location.href);
      cleanUrl.search = "";
      history.replaceState({}, "", cleanUrl.toString());

      dispatchAuthKitError(
        'token_exchange_failed',
        'Failed to exchange authorization code',
        error
      );
      clearPkce();
    }
  }

  let resolveReady: (value: { user: AuthKitUser | null }) => void;
  const ready = new Promise<{ user: AuthKitUser | null }>((resolve) => {
    resolveReady = resolve;
  });

  const authkit: AuthKitGlobal = {
    ready,
    signIn,
    signUp,
    signOut,
    getUser,
    getAccessToken,
    getState,
  };

  (window as any).AuthKit = authkit;

  function setupMultiTabSync(): void {
    window.addEventListener('storage', (event) => {
      if (event.key !== 'authkit:session') return;

      // Session was removed (sign-out in another tab)
      if (event.newValue === null && currentAccessToken !== null) {
        currentUser = null;
        currentAccessToken = null;
        dispatchAuthKitEvent('signed-out', { source: 'other-tab' });
        return;
      }

      // Session was added or updated
      if (event.newValue !== null) {
        try {
          const newSession = JSON.parse(event.newValue);

          if (newSession.accessToken !== currentAccessToken) {
            if (!isTokenExpired(newSession.accessToken)) {
              // Check before updating state
              const wasSignedOut = currentAccessToken === null;

              currentUser = newSession.user;
              currentAccessToken = newSession.accessToken;

              const eventName = wasSignedOut ? 'signed-in' : 'session-updated';
              dispatchAuthKitEvent(eventName, { user: newSession.user, source: 'other-tab' });
            }
          }
        } catch {
          // Silently ignore parse errors from other tabs
        }
      }
    });
  }

  setupMultiTabSync();

  const isCallbackUrl = (function () {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const hasCodeAndState = searchParams.has('code') && searchParams.has('state');
      if (!hasCodeAndState) return false;

      // Primary check: path-based matching
      const redirectPath = new URL(redirectUri, window.location.origin).pathname;
      const currentPath = window.location.pathname;
      const pathMatches =
        currentPath === redirectPath || currentPath === redirectPath + '/';

      if (pathMatches) return true;

      // Fallback: origin-only redirect URI accepts any path
      const redirectIsOriginOnly =
        new URL(redirectUri, window.location.origin).pathname === '/';
      if (redirectIsOriginOnly) return true;

      return false;
    } catch {
      return false;
    }
  })();

  if (config.autoCallback && isCallbackUrl) {
    handleCallback()
      .then(() => {
        resolveReady({ user: currentUser });
        dispatchAuthKitEvent("ready", { user: currentUser });
      })
      .catch((error) => {
        dispatchAuthKitError('callback_failed', 'Callback handling failed', error);
        resolveReady({ user: null });
        dispatchAuthKitEvent("ready", { user: null });
      });
  } else {
    resolveReady!({ user: currentUser });
    dispatchAuthKitEvent("ready", { user: currentUser });

    // Auto-redirect to sign-in if auth is required and no user
    if (config.requireAuth && !currentUser) {
      const returnTo = window.location.pathname + window.location.search + window.location.hash;
      signIn({ state: { returnTo } });
    }
  }
})();
