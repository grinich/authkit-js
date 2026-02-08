export interface AuthKitConfig {
  clientId: string;
  redirectUri: string;
  apiBaseUrl: string;
  autoCallback: boolean;
  requireAuth: boolean;
  autoRedirectOnExpiry?: boolean;
}

export interface PKCEBundle {
  state: string;
  codeVerifier: string;
  codeChallenge: string;
}

export interface AuthKitUser {
  sub: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
  organizationId?: string;
  [key: string]: unknown;
}

export interface TokenResponse {
  access_token: string;
  refresh_token?: string;
  user: {
    id: string;
    email: string;
    first_name: string | null;
    last_name: string | null;
    email_verified: boolean;
    profile_picture_url: string | null;
    created_at: string;
    updated_at: string;
  };
  authentication_method?: string;
}

export interface StoredSession {
  accessToken: string;
  user: AuthKitUser;
  storedAt: number;
}

export interface AuthKitGlobal {
  ready: Promise<{ user: AuthKitUser | null }>;
  signIn(opts?: SignInOptions): Promise<void>;
  signUp(opts?: Omit<SignInOptions, 'screenHint'>): Promise<void>;
  signOut(opts?: { returnTo?: string }): void;
  getUser(): AuthKitUser | null;
  getAccessToken(): string | null;
  getState(): Record<string, unknown> | null;
}

export interface SignInOptions {
  loginHint?: string;
  organizationId?: string;
  invitationToken?: string;
  state?: Record<string, unknown>;
  screenHint?: "sign-in" | "sign-up";
}

export type AuthKitErrorCode =
  | 'token_exchange_failed'
  | 'state_mismatch'
  | 'pkce_expired'
  | 'session_expired'
  | 'callback_failed';

export interface AuthKitError {
  code: AuthKitErrorCode;
  message: string;
  details?: unknown;
}

// Event detail types
export interface SignedInEventDetail {
  user: AuthKitUser;
  state?: Record<string, unknown> | null;
  source?: 'callback' | 'other-tab';
}

export interface SignedOutEventDetail {
  source?: 'user-action' | 'other-tab';
}

export interface ReadyEventDetail {
  user: AuthKitUser | null;
}

export interface ErrorEventDetail {
  error: AuthKitError;
}

export interface SessionUpdatedEventDetail {
  user: AuthKitUser;
  source: 'other-tab';
}

// TypeScript event map for type-safe listeners
export type AuthKitEventMap = {
  'authkit:ready': CustomEvent<ReadyEventDetail>;
  'authkit:signed-in': CustomEvent<SignedInEventDetail>;
  'authkit:signed-out': CustomEvent<SignedOutEventDetail>;
  'authkit:session-updated': CustomEvent<SessionUpdatedEventDetail>;
  'authkit:error': CustomEvent<ErrorEventDetail>;
};

// Global type augmentation
declare global {
  interface Window {
    AuthKit: AuthKitGlobal;
  }

  interface DocumentEventMap extends AuthKitEventMap {}
}
