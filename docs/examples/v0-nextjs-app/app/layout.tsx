'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import type { AuthKitUser } from '@workos-inc/authkit-js';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AuthKitUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const handleReady = (e: CustomEvent) => {
      setIsReady(true);
      setUser(e.detail.user);
    };

    const handleSignedIn = (e: CustomEvent) => {
      setUser(e.detail.user);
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
      document.removeEventListener('authkit:ready', handleReady as any);
      document.removeEventListener('authkit:signed-in', handleSignedIn as any);
      document.removeEventListener('authkit:signed-out', handleSignedOut);
      document.removeEventListener('authkit:error', handleError as any);
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <Script
          src="https://cdn.workos.com/authkit.js"
          data-client-id={process.env.NEXT_PUBLIC_WORKOS_CLIENT_ID}
          data-redirect-uri={process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI || typeof window !== 'undefined' ? window.location.origin : ''}
          strategy="afterInteractive"
        />
      </head>
      <body>
        <nav className="navbar">
          <div className="container">
            <h1>v0.dev + AuthKit.js</h1>
            {isReady && (
              <div className="nav-actions">
                {user ? (
                  <div className="user-menu">
                    <span className="user-email">{user.email}</span>
                    <button
                      onClick={() => window.AuthKit.signOut()}
                      className="btn btn-secondary"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => window.AuthKit.signIn()}
                    className="btn btn-primary"
                  >
                    Sign In
                  </button>
                )}
              </div>
            )}
          </div>
        </nav>

        <main className="main">
          {children}
        </main>
      </body>
    </html>
  );
}
