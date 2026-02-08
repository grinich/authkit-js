# AuthKit.js v0.dev Example

Complete Next.js App Router example for v0.dev with TypeScript.

## Features

- ✅ Next.js 14 App Router
- ✅ TypeScript with full AuthKit types
- ✅ Client-side authentication
- ✅ Auto-protected by default
- ✅ Error handling
- ✅ Multi-tab sync
- ✅ Beautiful responsive UI

## Setup

1. Copy `.env.local.example` to `.env.local`
2. Add your WorkOS credentials:
   ```env
   NEXT_PUBLIC_WORKOS_CLIENT_ID=client_01ABC...
   NEXT_PUBLIC_WORKOS_REDIRECT_URI=http://localhost:3000
   ```
3. Install dependencies: `npm install`
4. Run: `npm run dev`
5. Open http://localhost:3000

## v0.dev AI Prompt

Use this prompt to have v0 generate this app:

```
Create a Next.js 14 App Router app with WorkOS AuthKit authentication.

REQUIREMENTS:
- Use Next.js App Router (app/ directory)
- TypeScript with proper types
- Client-side auth using AuthKit.js CDN script
- Mark layout.tsx as 'use client'
- Use next/script with strategy="afterInteractive"
- Store credentials in .env.local as NEXT_PUBLIC_WORKOS_CLIENT_ID
- Beautiful gradient background (purple to pink)
- Responsive navbar with user info
- Dashboard showing user details and access token
- Handle all auth events (ready, signed-in, signed-out, error)

AUTHKIT INTEGRATION:
1. In layout.tsx, add Script tag in <head>:
   <Script
     src="https://cdn.workos.com/authkit.js"
     data-client-id={process.env.NEXT_PUBLIC_WORKOS_CLIENT_ID}
     strategy="afterInteractive"
   />

2. Listen for events:
   document.addEventListener('authkit:ready', (e) => {
     const user = e.detail.user;
   });

3. Global API:
   - window.AuthKit.signIn()
   - window.AuthKit.signOut()
   - window.AuthKit.getUser()
   - window.AuthKit.getAccessToken()

4. TypeScript types:
   import type { AuthKitUser } from '@workos-inc/authkit-js';

5. App is auto-protected by default (requires auth)

STYLING:
- Modern, clean design
- Gradient background (#667eea to #764ba2)
- White cards with shadows
- Professional typography
- Smooth transitions

COPY THE COMPLETE CODE FROM: [paste app/layout.tsx and app/page.tsx]
```

## Key Implementation Details

### 1. Client-Side Only

All components using AuthKit must be marked with `'use client'`:

```tsx
'use client';

import Script from 'next/script';
```

### 2. Script Loading

Use `next/script` with `afterInteractive` strategy:

```tsx
<Script
  src="https://cdn.workos.com/authkit.js"
  data-client-id={process.env.NEXT_PUBLIC_WORKOS_CLIENT_ID}
  strategy="afterInteractive"
/>
```

### 3. TypeScript Types

Import types for full autocomplete:

```tsx
import type { AuthKitUser } from '@workos-inc/authkit-js';
```

### 4. Event Handling

Listen for all auth events:

```tsx
useEffect(() => {
  const handleReady = (e: CustomEvent) => {
    const user = e.detail.user;
    setUser(user);
  };

  const handleSignedIn = (e: CustomEvent) => {
    const user = e.detail.user;
    setUser(user);
  };

  const handleSignedOut = () => {
    setUser(null);
  };

  const handleError = (e: CustomEvent) => {
    const { error } = e.detail;
    console.error(`Auth error [${error.code}]:`, error.message);
  };

  document.addEventListener('authkit:ready', handleReady as any);
  document.addEventListener('authkit:signed-in', handleSignedIn as any);
  document.addEventListener('authkit:signed-out', handleSignedOut);
  document.addEventListener('authkit:error', handleError as any);

  return () => {
    // Cleanup
  };
}, []);
```

### 5. Global API Usage

Access AuthKit methods via window:

```tsx
<button onClick={() => window.AuthKit.signIn()}>
  Sign In
</button>

<button onClick={() => window.AuthKit.signOut()}>
  Sign Out
</button>

const user = window.AuthKit.getUser();
const token = window.AuthKit.getAccessToken();
```

## Making API Calls

Use the access token for authenticated requests:

```tsx
const response = await fetch('/api/protected', {
  headers: {
    'Authorization': `Bearer ${window.AuthKit.getAccessToken()}`
  }
});
```

## Configuration Options

### Allow Public Access

To disable auto-protect:

```env
NEXT_PUBLIC_WORKOS_REQUIRE_AUTH=false
```

Update script tag:
```tsx
<Script
  src="https://cdn.workos.com/authkit.js"
  data-client-id={process.env.NEXT_PUBLIC_WORKOS_CLIENT_ID}
  data-require-auth={process.env.NEXT_PUBLIC_WORKOS_REQUIRE_AUTH || 'true'}
  strategy="afterInteractive"
/>
```

### Auto-Redirect on Expiry

```env
NEXT_PUBLIC_WORKOS_AUTO_REDIRECT_ON_EXPIRY=true
```

## Common Issues

### "AuthKit is not defined"

Make sure you're accessing AuthKit after the `ready` event or checking if it exists:

```tsx
if (window.AuthKit) {
  const user = window.AuthKit.getUser();
}
```

### TypeScript Errors

Add global type declaration:

```tsx
declare global {
  interface Window {
    AuthKit: any;
  }
}
```

Or import the types package:

```tsx
import type { AuthKitUser } from '@workos-inc/authkit-js';
```

## License

MIT
