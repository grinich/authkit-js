# AuthKit.js

One script tag. Zero build step.

Drop-in authentication for any website using [WorkOS AuthKit](https://workos.com/authkit) PKCE flow in a single script tag.

## Quick Start

### 1. Add the script

Drop this into your HTML with your [WorkOS client ID](https://dashboard.workos.com):

```html
<script src="https://cdn.workos.com/authkit.js"
  data-client-id="client_01ABC..."
></script>
```

### 2. Wire up buttons

Call the global `AuthKit` methods from anywhere:

```html
<button onclick="AuthKit.signIn()">Sign In</button>
<button onclick="AuthKit.signUp()">Sign Up</button>
<button onclick="AuthKit.signOut()">Sign Out</button>
```

### 3. Add your redirect URI

Add your app's URL to the [WorkOS Dashboard](https://dashboard.workos.com/redirects) as a redirect URI. This ensures only your domain can complete the auth flow.

Done! Get back to building the rest of your app.

## API Reference

All methods are available on the global `AuthKit` object.

### Authentication

#### `AuthKit.signIn()`

```ts
signIn(opts?: SignInOptions): Promise<void>
```

Starts the OAuth PKCE flow and redirects the user to the WorkOS sign-in page.

| Option | Type | Description |
|--------|------|-------------|
| `loginHint` | `string` | Pre-fill the email field |
| `screenHint` | `"sign-in" \| "sign-up"` | Which screen to show (default: sign-in) |
| `organizationId` | `string` | Target a specific organization |
| `invitationToken` | `string` | Accept an organization invitation |
| `state` | `Record<string, unknown>` | Custom state persisted through the flow |

#### `AuthKit.signUp()`

```ts
signUp(opts?: SignInOptions): Promise<void>
```

Shorthand for `signIn({ screenHint: "sign-up" })`. Accepts all the same options except `screenHint`.

#### `AuthKit.signOut()`

```ts
signOut(opts?: { returnTo?: string }): void
```

Clears the local session and redirects to the WorkOS logout endpoint. Optionally redirect to a custom URL after logout.

### State

#### `AuthKit.ready`

```ts
readonly ready: Promise<{ user: AuthKitUser | null }>
```

Resolves when the script has initialized and any OAuth callback has been processed. If the user has an active session, `user` is populated.

#### `AuthKit.getUser()`

```ts
getUser(): AuthKitUser | null
```

Returns the current user or `null` if not signed in. The user object includes:

| Property | Type | Description |
|----------|------|-------------|
| `sub` | `string` | User ID |
| `email` | `string?` | Email address |
| `firstName` | `string?` | First name |
| `lastName` | `string?` | Last name |
| `profilePictureUrl` | `string?` | Avatar URL |
| `organizationId` | `string?` | Current organization |

#### `AuthKit.getAccessToken()`

```ts
getAccessToken(): string | null
```

Returns the raw JWT access token for making authenticated API requests, or `null` if not signed in.

## Events

Listen on `document` for lifecycle events. All events bubble.

### `authkit:ready`

Fired when the script has initialized. If a callback was processed, the user is available in the detail.

```ts
detail: { user: AuthKitUser | null }
```

### `authkit:signed-in`

Fired after a successful OAuth callback and token exchange.

```ts
detail: { user: AuthKitUser }
```

### `authkit:signed-out`

Fired when `signOut()` is called, before the redirect.

```ts
detail: undefined
```

## Configuration

Configure via `data-*` attributes on the script tag.

| Attribute | Required | Default | Description |
|-----------|----------|---------|-------------|
| `data-client-id` | Yes | - | Your WorkOS client ID |
| `data-redirect-uri` | No | `window.location.origin` | OAuth redirect URI (must match WorkOS dashboard) |
| `data-api-hostname` | No | `api.workos.com` | Override WorkOS API hostname |
| `data-dev-mode` | No | auto-detect | Enable development mode (auto-detected on localhost) |
| `data-auto-callback` | No | `true` | Auto-handle OAuth callback on page load |

## Links

- [Documentation](https://authkit.dev)
- [WorkOS Dashboard](https://dashboard.workos.com)
- [GitHub](https://github.com/grinich/authkit-js)
