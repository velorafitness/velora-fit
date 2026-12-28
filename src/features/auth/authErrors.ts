export function mapAuthError(error: unknown): string {
  const code = (error as { code?: string })?.code ?? '';

  switch (code) {
    case 'auth/email-already-in-use':
      return 'auth.errors.emailInUse';
    case 'auth/invalid-email':
      return 'auth.errors.invalidEmail';
    case 'auth/weak-password':
    case 'auth/missing-password':
      return 'auth.errors.weakPassword';
    case 'auth/user-not-found':
      return 'auth.errors.userNotFound';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'auth.errors.wrongPassword';
    case 'auth/too-many-requests':
      return 'auth.errors.tooManyRequests';
    case 'auth/network-request-failed':
      return 'auth.errors.networkError';
    case 'auth/popup-closed-by-user':
    case 'auth/popup-blocked':
    case 'auth/cancelled-popup-request':
      return 'auth.errors.popupBlocked';
    case 'auth/account-exists-with-different-credential':
      return 'auth.errors.accountExistsWithDifferent';
    case 'auth/unauthorized-domain':
      return 'auth.errors.unauthorizedDomain';
    default:
      return 'auth.errors.generic';
  }
}
