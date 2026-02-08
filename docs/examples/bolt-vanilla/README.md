# AuthKit.js Bolt.new Example

This is a complete working example of AuthKit.js for Bolt.new environments.

## Key Features

- **Zero build step** - Works directly in Bolt.new without npm
- **CDN-only** - All dependencies loaded from CDN
- **Vanilla JavaScript** - No framework required
- **Error handling** - Listens for auth errors
- **Auto-protected** - Requires authentication by default

## Setup

1. Replace `data-client-id` with your WorkOS Client ID
2. Replace `data-redirect-uri` with your Bolt.new app URL
3. Copy this file to your Bolt.new project
4. Done! Authentication is ready

## Configuration

### Allow Public Access

To make the app public (opt-out of auto-protect):

```html
<script
  src="https://cdn.workos.com/authkit.js"
  data-client-id="client_..."
  data-require-auth="false"
></script>
```

### Auto-Redirect on Token Expiry

```html
<script
  src="https://cdn.workos.com/authkit.js"
  data-client-id="client_..."
  data-auto-redirect-on-expiry="true"
></script>
```

## Bolt.new AI Prompt

Use this prompt to have Bolt.new integrate AuthKit:

```
Add WorkOS AuthKit authentication to this app.

CRITICAL RULES FOR BOLT.NEW:
- DO NOT run npm install
- DO NOT add any npm packages
- DO NOT import any modules
- USE CDN script tags ONLY
- Use vanilla JavaScript (no frameworks)

Implementation:
1. Add AuthKit.js script tag:
<script
  src="https://cdn.workos.com/authkit.js"
  data-client-id="client_01JHA6VYG8A7T9XVT7TEJGGFS8"
  data-redirect-uri="[CURRENT_URL]"
></script>

2. Listen for authkit:ready event:
document.addEventListener('authkit:ready', (e) => {
  const user = e.detail.user;
  // Update UI based on user state
});

3. Add sign-in/out buttons:
<button onclick="AuthKit.signIn()">Sign In</button>
<button onclick="AuthKit.signOut()">Sign Out</button>

4. AuthKit automatically protects your app by default
   - Users will be redirected to sign-in if not authenticated
   - To allow public access, add: data-require-auth="false"

COPY THE COMPLETE EXAMPLE FROM: [paste index.html]
```

## Events

AuthKit.js fires the following events you can listen for:

```javascript
// App is ready (fires once on load)
document.addEventListener('authkit:ready', (e) => {
  const user = e.detail.user; // null if not signed in
});

// User signed in
document.addEventListener('authkit:signed-in', (e) => {
  const { user, state, source } = e.detail;
  // source: 'callback' | 'other-tab'
});

// User signed out
document.addEventListener('authkit:signed-out', (e) => {
  const { source } = e.detail;
  // source: 'user-action' | 'other-tab'
});

// Authentication error
document.addEventListener('authkit:error', (e) => {
  const { error } = e.detail;
  // error.code: 'token_exchange_failed' | 'state_mismatch' | etc.
  console.error(error.message);
});
```

## Multi-Tab Support

AuthKit.js automatically syncs authentication state across browser tabs:

- Sign out in one tab → all tabs update
- Sign in in one tab → all tabs update
- Token expires → all tabs are notified

No additional code needed!

## Custom OAuth State

You can pass custom state through the OAuth flow:

```javascript
// Store state before sign-in
AuthKit.signIn({
  state: { returnTo: '/dashboard', fromPage: 'home' }
});

// Retrieve state after sign-in
document.addEventListener('authkit:signed-in', (e) => {
  const customState = e.detail.state;
  console.log(customState.returnTo); // '/dashboard'
});

// Or retrieve any time
const state = AuthKit.getState();
```

## License

MIT
