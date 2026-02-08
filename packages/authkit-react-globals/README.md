# @workos-inc/authkit-react-globals

React components for AuthKit.js designed for CDN usage in no-build environments like v0.dev, Bolt.new, and Lovable.dev.

## Installation

### CDN (for v0, Bolt, Lovable)

```html
<!-- Load AuthKit.js first -->
<script src="https://cdn.workos.com/authkit.js" data-client-id="client_..."></script>

<!-- Load React (if not already loaded) -->
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>

<!-- Load AuthKit React components -->
<script src="https://cdn.workos.com/authkit-react.js"></script>
```

### NPM (for projects with build tools)

For projects with npm and build tools, use the official `@workos-inc/authkit-react` package instead.

## Usage

```html
<div id="root"></div>

<script>
  const { AuthKitProvider, useAuth, SignInButton, UserButton } = window.AuthKitReact;
  const { createElement: h } = React;

  function App() {
    return h(AuthKitProvider, null, h(Dashboard));
  }

  function Dashboard() {
    const { isSignedIn, user } = useAuth();

    return isSignedIn
      ? h('div', null,
          h('p', null, `Welcome ${user.firstName || user.email}!`),
          h(UserButton, { showAvatar: true, showName: true })
        )
      : h(SignInButton);
  }

  ReactDOM.render(h(App), document.getElementById('root'));
</script>
```

## Components

### AuthKitProvider
Wrap your app with this provider to enable AuthKit React hooks.

### useAuth()
Hook to access auth state and methods:
- `user` - Current user object or null
- `isLoading` - Boolean indicating if auth is loading
- `isSignedIn` - Boolean indicating if user is signed in
- `signIn()` - Function to initiate sign-in
- `signUp()` - Function to initiate sign-up
- `signOut()` - Function to sign out
- `getAccessToken()` - Function to get current access token
- `getState()` - Function to get custom OAuth state

### SignInButton
Pre-built sign-in button component.

### SignUpButton
Pre-built sign-up button component.

### SignOutButton
Pre-built sign-out button component.

### UserButton
Dropdown menu showing user info with sign-out option.

### UserAvatar
Display user avatar or initials.

## License

MIT
