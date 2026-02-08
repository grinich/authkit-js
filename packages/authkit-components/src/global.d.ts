interface AuthKitUser {
  sub: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profilePictureUrl?: string;
  organizationId?: string;
}

declare global {
  interface Window {
    AuthKit: {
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

export {};
