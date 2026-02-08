import React, { createContext, useContext, useEffect, useState, useMemo, useCallback, useRef } from 'react';

// Global type declarations
declare global {
  interface Window {
    AuthKit?: {
      ready: Promise<{ user: AuthKitUser | null }>;
      signIn(opts?: any): Promise<void>;
      signUp(opts?: any): Promise<void>;
      signOut(opts?: any): void;
      getUser(): AuthKitUser | null;
      getAccessToken(): string | null;
      getState(): Record<string, unknown> | null;
    };
  }
}

export interface AuthKitUser {
  sub: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
  organizationId?: string;
  [key: string]: unknown;
}

interface AuthContextValue {
  user: AuthKitUser | null;
  isLoading: boolean;
  isSignedIn: boolean;
  signIn: (opts?: any) => Promise<void>;
  signUp: (opts?: any) => Promise<void>;
  signOut: (opts?: any) => void;
  getAccessToken: () => string | null;
  getState: () => Record<string, unknown> | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthKitProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthKitUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isLoadingRef = useRef(true);

  useEffect(() => {
    let mounted = true;

    // Auth event handlers
    const handleSignedIn = (e: CustomEvent) => {
      if (mounted) setUser(e.detail?.user ?? null);
    };
    const handleSignedOut = () => {
      if (mounted) setUser(null);
    };
    const handleSessionUpdated = (e: CustomEvent) => {
      if (mounted) setUser(e.detail?.user ?? null);
    };

    // Set up auth event listeners (needed regardless of when AuthKit loads)
    document.addEventListener('authkit:signed-in', handleSignedIn as EventListener);
    document.addEventListener('authkit:signed-out', handleSignedOut);
    document.addEventListener('authkit:session-updated', handleSessionUpdated as EventListener);

    // Function to complete initialization
    const completeInit = (initialUser: AuthKitUser | null) => {
      if (mounted) {
        setUser(initialUser);
        setIsLoading(false);
        isLoadingRef.current = false;
      }
    };

    // Try to initialize from AuthKit
    if (window.AuthKit) {
      window.AuthKit.ready.then(({ user }) => completeInit(user));
    } else {
      // AuthKit not loaded yet, listen for the ready event
      const handleReady = (e: CustomEvent) => {
        completeInit(e.detail?.user ?? null);
      };

      document.addEventListener('authkit:ready', handleReady as EventListener);

      // Fallback timeout - if AuthKit never loads, stop loading after 5s
      const timeout = setTimeout(() => {
        if (mounted && isLoadingRef.current) {
          console.warn('[AuthKitProvider] AuthKit.js not detected after 5s. Make sure the AuthKit script is loaded.');
          setIsLoading(false);
          isLoadingRef.current = false;
        }
      }, 5000);

      return () => {
        mounted = false;
        document.removeEventListener('authkit:ready', handleReady as EventListener);
        document.removeEventListener('authkit:signed-in', handleSignedIn as EventListener);
        document.removeEventListener('authkit:signed-out', handleSignedOut);
        document.removeEventListener('authkit:session-updated', handleSessionUpdated as EventListener);
        clearTimeout(timeout);
      };
    }

    return () => {
      mounted = false;
      document.removeEventListener('authkit:signed-in', handleSignedIn as EventListener);
      document.removeEventListener('authkit:signed-out', handleSignedOut);
      document.removeEventListener('authkit:session-updated', handleSessionUpdated as EventListener);
    };
  }, []);

  // Memoize methods that delegate to window.AuthKit at call time
  const signIn = useCallback((opts?: any) => {
    return window.AuthKit?.signIn(opts) ?? Promise.resolve();
  }, []);

  const signUp = useCallback((opts?: any) => {
    return window.AuthKit?.signUp(opts) ?? Promise.resolve();
  }, []);

  const signOut = useCallback((opts?: any) => {
    return window.AuthKit?.signOut(opts);
  }, []);

  const getAccessToken = useCallback(() => {
    return window.AuthKit?.getAccessToken() ?? null;
  }, []);

  const getState = useCallback(() => {
    return window.AuthKit?.getState() ?? null;
  }, []);

  const value: AuthContextValue = useMemo(() => ({
    user,
    isLoading,
    isSignedIn: user !== null,
    signIn,
    signUp,
    signOut,
    getAccessToken,
    getState,
  }), [user, isLoading, signIn, signUp, signOut, getAccessToken, getState]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthKitProvider');
  }
  return context;
}
