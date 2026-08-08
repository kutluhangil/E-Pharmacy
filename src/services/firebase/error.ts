import { FirebaseError } from 'firebase/app'

export interface AppError {
  code: string
  message: string
}

const AUTH_MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/invalid-email': 'This email address is not valid.',
  'auth/user-not-found': 'No account exists for this email address.',
  'auth/wrong-password': 'Email or password is incorrect.',
  'auth/email-already-in-use': 'An account with this email address already exists.',
  'auth/weak-password': 'The password must be at least 6 characters long.',
  'auth/too-many-requests': 'Too many attempts. Try again in a few minutes.',
  'auth/network-request-failed': 'Network request failed. Check your connection and try again.',
  'permission-denied': 'You are not allowed to perform this action.',
  unavailable: 'The service is temporarily unavailable. Try again in a moment.',
}

/**
 * Normalises an unknown thrown value into an AppError. The original code and
 * message are preserved so failures stay diagnosable.
 */
export function toAppError(error: unknown): AppError {
  if (error instanceof FirebaseError) {
    return {
      code: error.code,
      message: AUTH_MESSAGES[error.code] ?? `${error.message} (${error.code})`,
    }
  }

  if (error instanceof Error) {
    return { code: error.name, message: error.message }
  }

  return { code: 'unknown', message: `Unexpected failure: ${String(error)}` }
}
