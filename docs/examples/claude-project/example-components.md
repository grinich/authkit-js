# AuthKit.js Example Components

Copy-paste ready components for common authentication patterns.

---

## Sign In Button

### Vanilla JavaScript
```html
<button id="signin-btn">Sign In</button>

<script>
document.getElementById('signin-btn').addEventListener('click', () => {
  window.AuthKit.signIn();
});
</script>
```

### React
```tsx
function SignInButton() {
  return (
    <button onClick={() => window.AuthKit.signIn()}>
      Sign In
    </button>
  );
}
```

---

## Sign Out Button

### Vanilla JavaScript
```html
<button id="signout-btn">Sign Out</button>

<script>
document.getElementById('signout-btn').addEventListener('click', () => {
  window.AuthKit.signOut();
});
</script>
```

### React
```tsx
function SignOutButton() {
  return (
    <button onClick={() => window.AuthKit.signOut()}>
      Sign Out
    </button>
  );
}
```

---

## User Menu

### Vanilla JavaScript
```html
<div id="user-menu"></div>

<script>
function renderUserMenu() {
  const user = window.AuthKit.getUser();
  const container = document.getElementById('user-menu');

  if (user) {
    container.innerHTML = `
      <div class="user-info">
        <span>${user.email}</span>
        <button onclick="window.AuthKit.signOut()">Sign Out</button>
      </div>
    `;
  } else {
    container.innerHTML = `
      <button onclick="window.AuthKit.signIn()">Sign In</button>
    `;
  }
}

document.addEventListener('authkit:ready', renderUserMenu);
document.addEventListener('authkit:signed-in', renderUserMenu);
document.addEventListener('authkit:signed-out', renderUserMenu);
</script>
```

### React
```tsx
function UserMenu() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleReady = (e) => setUser(e.detail.user);
    const handleSignedIn = (e) => setUser(e.detail.user);
    const handleSignedOut = () => setUser(null);

    document.addEventListener('authkit:ready', handleReady);
    document.addEventListener('authkit:signed-in', handleSignedIn);
    document.addEventListener('authkit:signed-out', handleSignedOut);

    return () => {
      document.removeEventListener('authkit:ready', handleReady);
      document.removeEventListener('authkit:signed-in', handleSignedIn);
      document.removeEventListener('authkit:signed-out', handleSignedOut);
    };
  }, []);

  if (user) {
    return (
      <div className="user-info">
        <span>{user.email}</span>
        <button onClick={() => window.AuthKit.signOut()}>Sign Out</button>
      </div>
    );
  }

  return <button onClick={() => window.AuthKit.signIn()}>Sign In</button>;
}
```

---

## User Avatar

### React
```tsx
function UserAvatar({ size = 40 }) {
  const user = window.AuthKit.getUser();

  if (!user) return null;

  if (user.profilePictureUrl) {
    return (
      <img
        src={user.profilePictureUrl}
        alt={user.firstName || user.email}
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          objectFit: 'cover',
        }}
      />
    );
  }

  const initials = user.firstName
    ? user.firstName[0] + (user.lastName?.[0] || '')
    : user.email?.[0]?.toUpperCase() || '?';

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: '#6363F1',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 600,
        fontSize: size * 0.4,
      }}
    >
      {initials}
    </div>
  );
}
```

---

## Protected Page

### React
```tsx
function ProtectedPage({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.addEventListener('authkit:ready', (e) => {
      setIsAuthenticated(!!e.detail.user);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div>
        <h1>Please sign in</h1>
        <button onClick={() => window.AuthKit.signIn()}>Sign In</button>
      </div>
    );
  }

  return children;
}

// Usage
<ProtectedPage>
  <Dashboard />
</ProtectedPage>
```

---

## Error Display

### React
```tsx
function AuthError() {
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleError = (e) => {
      setError(e.detail.error);
      setTimeout(() => setError(null), 5000);
    };

    document.addEventListener('authkit:error', handleError);
    return () => document.removeEventListener('authkit:error', handleError);
  }, []);

  if (!error) return null;

  return (
    <div className="error-toast">
      <strong>Authentication Error</strong>
      <p>{error.message}</p>
      <small>Code: {error.code}</small>
    </div>
  );
}
```

---

## Complete React Hook

```tsx
import { useEffect, useState, useCallback } from 'react';

interface AuthKitUser {
  sub: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
}

interface UseAuthKitReturn {
  user: AuthKitUser | null;
  isLoading: boolean;
  isSignedIn: boolean;
  error: { code: string; message: string } | null;
  signIn: (opts?: any) => void;
  signUp: (opts?: any) => void;
  signOut: (opts?: any) => void;
  getAccessToken: () => string | null;
}

export function useAuthKit(): UseAuthKitReturn {
  const [user, setUser] = useState<AuthKitUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<{ code: string; message: string } | null>(null);

  useEffect(() => {
    const handleReady = (e: any) => {
      setUser(e.detail.user);
      setIsLoading(false);
    };

    const handleSignedIn = (e: any) => {
      setUser(e.detail.user);
      setError(null);
    };

    const handleSignedOut = () => {
      setUser(null);
    };

    const handleError = (e: any) => {
      setError(e.detail.error);
      setIsLoading(false);
    };

    document.addEventListener('authkit:ready', handleReady);
    document.addEventListener('authkit:signed-in', handleSignedIn);
    document.addEventListener('authkit:signed-out', handleSignedOut);
    document.addEventListener('authkit:error', handleError);

    return () => {
      document.removeEventListener('authkit:ready', handleReady);
      document.removeEventListener('authkit:signed-in', handleSignedIn);
      document.removeEventListener('authkit:signed-out', handleSignedOut);
      document.removeEventListener('authkit:error', handleError);
    };
  }, []);

  const signIn = useCallback((opts?: any) => {
    window.AuthKit?.signIn(opts);
  }, []);

  const signUp = useCallback((opts?: any) => {
    window.AuthKit?.signUp(opts);
  }, []);

  const signOut = useCallback((opts?: any) => {
    window.AuthKit?.signOut(opts);
  }, []);

  const getAccessToken = useCallback(() => {
    return window.AuthKit?.getAccessToken() || null;
  }, []);

  return {
    user,
    isLoading,
    isSignedIn: user !== null,
    error,
    signIn,
    signUp,
    signOut,
    getAccessToken,
  };
}
```

---

## Navbar Component

### React
```tsx
function Navbar() {
  const { user, isLoading, isSignedIn, signIn, signOut } = useAuthKit();

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem' }}>My App</h1>

      <div>
        {isLoading ? (
          <span>Loading...</span>
        ) : isSignedIn ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <UserAvatar size={32} />
            <span>{user?.firstName || user?.email}</span>
            <button onClick={() => signOut()}>Sign Out</button>
          </div>
        ) : (
          <button onClick={() => signIn()}>Sign In</button>
        )}
      </div>
    </nav>
  );
}
```

---

## API Call Helper

```tsx
// utils/api.ts
export async function authenticatedFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = window.AuthKit?.getAccessToken();

  if (!token) {
    throw new Error('Not authenticated');
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (response.status === 401) {
    // Token expired, trigger re-auth
    window.AuthKit?.signIn();
    throw new Error('Session expired');
  }

  return response;
}

// Usage
const data = await authenticatedFetch('/api/user/profile').then(r => r.json());
```
