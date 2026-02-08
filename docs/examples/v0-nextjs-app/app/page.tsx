'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    // Get initial user
    if (window.AuthKit) {
      const currentUser = window.AuthKit.getUser();
      setUser(currentUser);
      setAccessToken(window.AuthKit.getAccessToken());
    }

    // Listen for auth changes
    const handleSignedIn = (e: CustomEvent) => {
      setUser(e.detail.user);
      setAccessToken(window.AuthKit.getAccessToken());
    };

    const handleSignedOut = () => {
      setUser(null);
      setAccessToken(null);
    };

    document.addEventListener('authkit:signed-in', handleSignedIn as any);
    document.addEventListener('authkit:signed-out', handleSignedOut);

    return () => {
      document.removeEventListener('authkit:signed-in', handleSignedIn as any);
      document.removeEventListener('authkit:signed-out', handleSignedOut);
    };
  }, []);

  if (!user) {
    return (
      <div className="hero">
        <h2>Welcome to your authenticated Next.js app</h2>
        <p>This app is powered by AuthKit.js and v0.dev</p>
        <div className="features">
          <div className="feature-card">
            <h3>🔒 Secure by Default</h3>
            <p>Authentication required automatically</p>
          </div>
          <div className="feature-card">
            <h3>⚡ Zero Config</h3>
            <p>Just add the script tag</p>
          </div>
          <div className="feature-card">
            <h3>🎨 TypeScript Ready</h3>
            <p>Full type definitions included</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard">
        <h2>Welcome back, {user.firstName || user.email}! 👋</h2>

        <div className="info-card">
          <h3>User Information</h3>
          <dl>
            <dt>Email:</dt>
            <dd>{user.email}</dd>

            {user.firstName && (
              <>
                <dt>Name:</dt>
                <dd>{user.firstName} {user.lastName}</dd>
              </>
            )}

            <dt>User ID:</dt>
            <dd className="mono">{user.sub}</dd>

            {user.organizationId && (
              <>
                <dt>Organization ID:</dt>
                <dd className="mono">{user.organizationId}</dd>
              </>
            )}
          </dl>
        </div>

        <div className="info-card">
          <h3>Access Token</h3>
          <p className="token-preview">
            {accessToken ? `${accessToken.substring(0, 50)}...` : 'No token'}
          </p>
          <button
            onClick={() => {
              const token = window.AuthKit.getAccessToken();
              console.log('Access Token:', token);
              alert('Token logged to console');
            }}
            className="btn btn-secondary"
          >
            Log Token to Console
          </button>
        </div>

        <div className="info-card">
          <h3>Make an API Call</h3>
          <p>Use the access token to call your backend:</p>
          <pre className="code-block">{`fetch('/api/protected', {
  headers: {
    'Authorization': \`Bearer \${window.AuthKit.getAccessToken()}\`
  }
})`}</pre>
        </div>
      </div>
    </div>
  );
}

declare global {
  interface Window {
    AuthKit: any;
  }
}
