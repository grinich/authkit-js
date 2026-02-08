import { useEffect, useState } from 'react';

interface AuthKitUser {
  sub: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
  organizationId?: string;
  [key: string]: unknown;
}

interface UseAuthKitReturn {
  user: AuthKitUser | null;
  isReady: boolean;
  isLoading: boolean;
  isSignedIn: boolean;
  signIn: (opts?: any) => void;
  signUp: (opts?: any) => void;
  signOut: (opts?: any) => void;
  getAccessToken: () => string | null;
  getState: () => Record<string, unknown> | null;
}

export function useAuthKit(): UseAuthKitReturn {
  const [user, setUser] = useState<AuthKitUser | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load AuthKit script dynamically if not already loaded
    if (!document.querySelector('script[src*="authkit.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://cdn.workos.com/authkit.js';
      script.setAttribute('data-client-id', import.meta.env.VITE_WORKOS_CLIENT_ID || '');
      script.setAttribute('data-redirect-uri', window.location.origin);
      document.body.appendChild(script);
    }

    // Set up event listeners
    const handleReady = (e: any) => {
      setIsReady(true);
      setIsLoading(false);
      setUser(e.detail.user);
    };

    const handleSignedIn = (e: any) => {
      setUser(e.detail.user);
    };

    const handleSignedOut = () => {
      setUser(null);
    };

    const handleError = (e: any) => {
      console.error(`Auth error [${e.detail.error.code}]:`, e.detail.error.message);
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

  return {
    user,
    isReady,
    isLoading,
    isSignedIn: user !== null,
    signIn: (opts) => window.AuthKit?.signIn(opts),
    signUp: (opts) => window.AuthKit?.signUp(opts),
    signOut: (opts) => window.AuthKit?.signOut(opts),
    getAccessToken: () => window.AuthKit?.getAccessToken() || null,
    getState: () => window.AuthKit?.getState() || null,
  };
}

// Global type declaration
declare global {
  interface Window {
    AuthKit: any;
  }
}
