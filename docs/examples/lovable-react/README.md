# AuthKit.js Lovable.dev Example

React example with custom `useAuthKit` hook for Lovable.dev projects.

## Features

- ✅ Custom React hook (`useAuthKit`)
- ✅ Dynamic script loading
- ✅ Full TypeScript support
- ✅ Error handling
- ✅ Loading states
- ✅ Beautiful responsive UI

## Key Files

- `src/hooks/useAuthKit.ts` - Custom React hook for AuthKit
- `src/App.tsx` - Main application component
- `src/index.css` - Styling

## Setup

1. Add your WorkOS Client ID to `.env`:
   ```env
   VITE_WORKOS_CLIENT_ID=client_01ABC...
   ```

2. Copy the `useAuthKit` hook to your project

3. Use it in your components:
   ```tsx
   import { useAuthKit } from './hooks/useAuthKit';

   function App() {
     const { user, isLoading, isSignedIn, signIn, signOut } = useAuthKit();
     // ...
   }
   ```

## Lovable.dev AI Prompt

Use this prompt to have Lovable integrate AuthKit:

```
Add WorkOS AuthKit authentication to this React app.

IMPORTANT FOR LOVABLE:
- DO NOT use Supabase Auth
- DO NOT install any auth npm packages
- Use AuthKit.js from CDN only

IMPLEMENTATION:

1. Create a custom React hook at src/hooks/useAuthKit.ts:
   - Dynamically loads AuthKit.js script
   - Manages auth state (user, isLoading, isSignedIn)
   - Provides signIn, signOut, getAccessToken methods
   - Handles all auth events

2. Environment variables (.env):
   VITE_WORKOS_CLIENT_ID=client_...

3. Usage in components:
   import { useAuthKit } from './hooks/useAuthKit';

   function App() {
     const { user, isLoading, isSignedIn, signIn, signOut } = useAuthKit();

     if (isLoading) return <div>Loading...</div>;

     return isSignedIn ? (
       <div>
         <p>Welcome {user.email}</p>
         <button onClick={() => signOut()}>Sign Out</button>
       </div>
     ) : (
       <button onClick={() => signIn()}>Sign In</button>
     );
   }

4. AuthKit auto-protects by default - users redirected to sign-in if not authenticated

COPY THE COMPLETE HOOK FROM: [paste useAuthKit.ts]
```

## The useAuthKit Hook

The hook provides:

```typescript
interface UseAuthKitReturn {
  user: AuthKitUser | null;      // Current user or null
  isReady: boolean;              // AuthKit initialized
  isLoading: boolean;            // Loading state
  isSignedIn: boolean;           // User is authenticated
  signIn: (opts?) => void;       // Trigger sign-in
  signUp: (opts?) => void;       // Trigger sign-up
  signOut: (opts?) => void;      // Trigger sign-out
  getAccessToken: () => string | null;  // Get JWT token
  getState: () => object | null; // Get custom OAuth state
}
```

## Making API Calls

```typescript
const { getAccessToken } = useAuthKit();

async function fetchData() {
  const response = await fetch('/api/protected', {
    headers: {
      'Authorization': `Bearer ${getAccessToken()}`
    }
  });
  return response.json();
}
```

## Custom OAuth State

Pass state through the OAuth flow:

```typescript
const { signIn, getState } = useAuthKit();

// Before sign-in
signIn({ state: { returnTo: '/dashboard', source: 'homepage' } });

// After sign-in
const state = getState();
console.log(state.returnTo); // '/dashboard'
```

## Configuration

### Allow Public Access

Modify the hook to not auto-protect:

```typescript
script.setAttribute('data-require-auth', 'false');
```

### Custom Redirect URI

```typescript
script.setAttribute('data-redirect-uri', 'https://myapp.lovable.dev/callback');
```

## Error Handling

The hook automatically logs errors to console. To handle errors in your UI:

```typescript
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const handleError = (e: any) => {
    setError(e.detail.error.message);
  };
  document.addEventListener('authkit:error', handleError);
  return () => document.removeEventListener('authkit:error', handleError);
}, []);
```

## Multi-Tab Support

AuthKit automatically syncs auth state across tabs. The hook handles this automatically - when a user signs out in one tab, all tabs update.

## License

MIT
