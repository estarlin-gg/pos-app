export const errorMessages: Record<string, string> = {
  "auth/email-already-in-use": "An account already exists with this email address.",
  "auth/invalid-email": "The email address is not valid.",
  "auth/operation-not-allowed": "Registration is not allowed.",
  "auth/weak-password": "The password must be at least 6 characters long.",
  "auth/user-not-found": "No account was found with this email address.",
  "auth/wrong-password": "The password is incorrect.",
  "auth/invalid-credential": "The provided credential is invalid.",
  "auth/invalid-verification-code": "The verification code is invalid.",
  "auth/invalid-verification-id": "The verification ID is invalid.",
  "auth/too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
  "auth/requires-recent-login": "This operation requires a recent login. Please log in again.",
  "auth/network-request-failed": "A network error has occurred. Please check your internet connection.",
  "auth/user-disabled": "The user account has been disabled by an administrator.",
  "auth/popup-closed-by-user": "The popup window was closed before completing the operation.",
  "auth/credential-already-in-use": "This credential is already associated with a different user account.",
};

export const getFirebaseErrorMessage = (error: unknown): string => {
  const code = (error as { code?: string })?.code;
  const message = code ? errorMessages[code] : undefined;
  return message || "An unexpected error occurred. Please try again.";
};
