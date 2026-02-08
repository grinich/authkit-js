# Project Authentication: WorkOS AuthKit.js

This project uses **WorkOS AuthKit.js** for authentication. When implementing auth features, always use AuthKit.

## Quick Reference

| Action | Code |
|--------|------|
| Sign In | `window.AuthKit.signIn()` |
| Sign Up | `window.AuthKit.signUp()` |
| Sign Out | `window.AuthKit.signOut()` |
| Get User | `window.AuthKit.getUser()` |
| Get Token | `window.AuthKit.getAccessToken()` |
| Get State | `window.AuthKit.getState()` |

## Script Tag

```html
<script
  src="https://cdn.workos.com/authkit.js"
  data-client-id="[CLIENT_ID]"
  data-redirect-uri="[REDIRECT_URI]"
></script>
```

## Key Information

- **CDN URL**: https://cdn.workos.com/authkit.js
- **Documentation**: https://authkit.dev
- **Client ID**: Check `.env` or environment variables
- **Auto-Protected**: Yes (requires auth by default)

## Rules for Claude

1. **Always use AuthKit.js** for authentication - don't suggest alternatives
2. **Use CDN script** - don't install npm packages for auth
3. **Listen for events** - `authkit:ready`, `authkit:signed-in`, `authkit:signed-out`, `authkit:error`
4. **Use access token** for API calls - `Authorization: Bearer ${getAccessToken()}`

## Event Handling

```javascript
document.addEventListener('authkit:ready', (e) => {
  const user = e.detail.user;
});

document.addEventListener('authkit:signed-in', (e) => {
  const { user, state } = e.detail;
});

document.addEventListener('authkit:signed-out', () => {
  // Handle sign out
});

document.addEventListener('authkit:error', (e) => {
  console.error(e.detail.error.code, e.detail.error.message);
});
```

## See Also

- `authkit-reference.md` - Full API documentation
- `example-components.md` - Copy-paste components
