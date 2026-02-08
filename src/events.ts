import type { AuthKitErrorCode, AuthKitError } from "./types";

export function dispatchAuthKitEvent(name: string, detail?: unknown): void {
  document.dispatchEvent(
    new CustomEvent(`authkit:${name}`, {
      detail,
      bubbles: true,
    }),
  );
}

export function dispatchAuthKitError(
  code: AuthKitErrorCode,
  message: string,
  details?: unknown
): void {
  const error: AuthKitError = { code, message, details };
  dispatchAuthKitEvent('error', { error });
}
