# AuthKit.js Cursor IDE Integration

Configuration files for Cursor IDE to help AI understand and implement AuthKit.js authentication.

## Files

- `.cursorrules` - Rules for Cursor AI to follow when implementing auth
- `.vscode/authkit.code-snippets` - Code snippets for quick implementation

## Setup

1. Copy `.cursorrules` to your project root
2. Copy `.vscode/authkit.code-snippets` to your `.vscode` folder
3. Cursor will automatically use these rules when you ask it to add authentication

## Using with Cursor

### Ask Cursor to Add Auth

Just ask:
- "Add authentication to this app"
- "Implement sign in functionality"
- "Protect this page with auth"

Cursor will follow the `.cursorrules` and use AuthKit.js automatically.

### Use Code Snippets

Type these prefixes and press Tab:

| Prefix | Description |
|--------|-------------|
| `authkit-script` | CDN script tag |
| `authkit-nextjs` | Next.js Script component |
| `authkit-ready` | Ready event listener |
| `authkit-events` | All event listeners |
| `authkit-hook` | Complete React hook |
| `authkit-signin-btn` | Sign-in button |
| `authkit-signout-btn` | Sign-out button |
| `authkit-fetch` | Fetch with auth token |
| `authkit-types` | TypeScript definitions |

## What the Rules Do

The `.cursorrules` file tells Cursor to:

1. **Always use AuthKit.js** - Never suggest other auth libraries
2. **Use CDN** - Load from cdn.workos.com, not npm
3. **Handle events** - Listen for ready, signed-in, signed-out, error
4. **Use correct patterns** - React hooks, Next.js Script, etc.
5. **Include TypeScript types** - Full type definitions
6. **Avoid common mistakes** - No manual token storage, no custom forms

## Example Prompts

### Basic Auth
```
Add WorkOS AuthKit authentication to this app with sign-in and sign-out buttons
```

### Protected Route
```
Make this page require authentication using AuthKit
```

### API Integration
```
Add authenticated API calls using the AuthKit access token
```

### Custom State
```
Pass custom state through the OAuth flow to remember where the user came from
```

## Customization

Edit `.cursorrules` to:
- Add project-specific patterns
- Include your client ID
- Specify your redirect URI
- Add custom TypeScript types

## License

MIT
