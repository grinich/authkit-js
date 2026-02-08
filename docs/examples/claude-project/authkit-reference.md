# AuthKit.js Complete API Reference

## Installation

### Script Tag (Recommended)

```html
<script
  src="https://cdn.workos.com/authkit.js"
  data-client-id="client_01ABC..."
  data-redirect-uri="http://localhost:3000"
></script>
```

### Configuration Attributes

| Attribute | Required | Default | Description |
|-----------|----------|---------|-------------|
| `data-client-id` | Yes | - | WorkOS Client ID |
| `data-redirect-uri` | No | `window.location.origin` | OAuth callback URL |
| `data-require-auth` | No | `"true"` | Auto-redirect if not authenticated |
| `data-auto-redirect-on-expiry` | No | `"false"` | Redirect on token expiry |
| `data-dev-mode` | No | Auto-detect | Enable dev mode on localhost |
| `data-auto-callback` | No | `"true"` | Auto-handle OAuth callback |

---

## Global API

### `window.AuthKit.ready`

Promise that resolves when AuthKit is initialized.

```typescript
window.AuthKit.ready.then(({ user }) => {
  console.log('AuthKit ready, user:', user);
});
```

### `window.AuthKit.signIn(options?)`

Redirects to WorkOS sign-in page.

```typescript
interface SignInOptions {
  loginHint?: string;         // Pre-fill email
  organizationId?: string;    // SSO organization
  invitationToken?: string;   // Invitation token
  state?: Record<string, unknown>; // Custom state
}

// Examples
window.AuthKit.signIn();
window.AuthKit.signIn({ loginHint: 'user@example.com' });
window.AuthKit.signIn({ state: { returnTo: '/dashboard' } });
```

### `window.AuthKit.signUp(options?)`

Redirects to WorkOS sign-up page.

```typescript
window.AuthKit.signUp();
window.AuthKit.signUp({ loginHint: 'newuser@example.com' });
```

### `window.AuthKit.signOut(options?)`

Signs out the user and optionally redirects.

```typescript
interface SignOutOptions {
  returnTo?: string;  // URL to redirect after logout
}

window.AuthKit.signOut();
window.AuthKit.signOut({ returnTo: '/goodbye' });
```

### `window.AuthKit.getUser()`

Returns the current user or null.

```typescript
interface AuthKitUser {
  sub: string;                    // User ID
  email?: string;                 // Email address
  firstName?: string;             // First name
  lastName?: string;              // Last name
  profilePictureUrl?: string;     // Avatar URL
  organizationId?: string;        // Organization ID (if SSO)
}

const user = window.AuthKit.getUser();
if (user) {
  console.log('Logged in as:', user.email);
}
```

### `window.AuthKit.getAccessToken()`

Returns the JWT access token or null. Automatically validates token expiry.

```typescript
const token = window.AuthKit.getAccessToken();

// Use for API calls
fetch('/api/data', {
  headers: { 'Authorization': `Bearer ${token}` }
});
```

### `window.AuthKit.getState()`

Returns custom OAuth state passed during sign-in.

```typescript
// Before sign-in
window.AuthKit.signIn({ state: { returnTo: '/profile' } });

// After sign-in
const state = window.AuthKit.getState();
console.log(state.returnTo); // '/profile'
```

---

## Events

### `authkit:ready`

Fired when AuthKit initializes.

```typescript
document.addEventListener('authkit:ready', (e: CustomEvent) => {
  const { user } = e.detail;
  // user is AuthKitUser | null
});
```

### `authkit:signed-in`

Fired when user signs in.

```typescript
document.addEventListener('authkit:signed-in', (e: CustomEvent) => {
  const { user, state, source } = e.detail;
  // user: AuthKitUser
  // state: Custom OAuth state or null
  // source: 'callback' | 'other-tab'
});
```

### `authkit:signed-out`

Fired when user signs out.

```typescript
document.addEventListener('authkit:signed-out', (e: CustomEvent) => {
  const { source } = e.detail;
  // source: 'user-action' | 'other-tab'
});
```

### `authkit:error`

Fired on authentication errors.

```typescript
document.addEventListener('authkit:error', (e: CustomEvent) => {
  const { error } = e.detail;
  // error.code: AuthKitErrorCode
  // error.message: string
  // error.details?: unknown
});

type AuthKitErrorCode =
  | 'token_exchange_failed'  // OAuth code exchange failed
  | 'state_mismatch'         // CSRF protection triggered
  | 'pkce_expired'           // PKCE verifier expired
  | 'session_expired';       // Token expired
```

### `authkit:session-updated`

Fired when session updates from another tab.

```typescript
document.addEventListener('authkit:session-updated', (e: CustomEvent) => {
  const { user, source } = e.detail;
  // source: 'other-tab'
});
```

---

## Multi-Tab Sync

AuthKit automatically syncs authentication state across browser tabs:

- Sign out in one tab → all tabs update and fire `signed-out`
- Sign in in one tab → all tabs update and fire `signed-in`
- Token refresh → all tabs get new token

No additional code needed.

---

## Token Expiry

AuthKit automatically:

1. Validates tokens before returning from `getAccessToken()`
2. Clears expired sessions
3. Fires `authkit:error` with code `session_expired`
4. Optionally redirects to sign-in (if `data-auto-redirect-on-expiry="true"`)

---

## TypeScript Support

AuthKit includes TypeScript definitions. Add to your project:

```typescript
// types/authkit.d.ts
declare global {
  interface Window {
    AuthKit: AuthKitGlobal;
  }
}

interface AuthKitGlobal {
  ready: Promise<{ user: AuthKitUser | null }>;
  signIn(opts?: SignInOptions): Promise<void>;
  signUp(opts?: SignInOptions): Promise<void>;
  signOut(opts?: { returnTo?: string }): void;
  getUser(): AuthKitUser | null;
  getAccessToken(): string | null;
  getState(): Record<string, unknown> | null;
}

interface AuthKitUser {
  sub: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
  organizationId?: string;
}

interface SignInOptions {
  loginHint?: string;
  organizationId?: string;
  invitationToken?: string;
  state?: Record<string, unknown>;
}
```

---

## Security Features

### Auto-Protection
Apps require authentication by default. Unauthenticated users are redirected to sign-in with return URL preserved.

### PKCE
All OAuth flows use PKCE (Proof Key for Code Exchange) for security.

### State Validation
State parameter prevents CSRF attacks. Mismatch fires `state_mismatch` error.

### Token Validation
Tokens are validated for expiry before use, with 30-second clock skew buffer.

### Secure Storage
- Access tokens stored in localStorage
- PKCE verifiers stored in sessionStorage
- Custom state stored in sessionStorage

---

## Common Patterns

### React Hook
```typescript
function useAuthKit() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.addEventListener('authkit:ready', (e) => {
      setUser(e.detail.user);
      setLoading(false);
    });
    document.addEventListener('authkit:signed-in', (e) => setUser(e.detail.user));
    document.addEventListener('authkit:signed-out', () => setUser(null));
  }, []);

  return { user, loading, isSignedIn: !!user };
}
```

### Protected Fetch
```typescript
async function protectedFetch(url: string, options: RequestInit = {}) {
  const token = window.AuthKit.getAccessToken();
  if (!token) throw new Error('Not authenticated');

  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
    },
  });
}
```

### Redirect After Login
```typescript
// Before sign-in
const currentPath = window.location.pathname;
window.AuthKit.signIn({ state: { returnTo: currentPath } });

// AuthKit automatically redirects to returnTo after sign-in
```
