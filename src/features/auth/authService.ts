import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
  type User
} from 'firebase/auth';
import { auth } from '@/services/firebase';

function requireAuth() {
  if (!auth) {
    throw new Error('Firebase Auth not configured');
  }
  return auth;
}

export async function signUpWithEmail(
  email: string,
  password: string,
  displayName?: string
): Promise<User> {
  const a = requireAuth();
  const credential = await createUserWithEmailAndPassword(a, email, password);
  const user = credential.user;

  if (displayName && displayName.trim()) {
    await updateProfile(user, { displayName: displayName.trim() }).catch(
      () => {
        // Nie blokuj rejestracji, jeśli updateProfile się nie powiedzie.
      }
    );
  }

  await sendEmailVerification(user).catch(() => {
    // Użytkownik może wysłać ponownie z profilu.
  });

  return user;
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<User> {
  const a = requireAuth();
  const credential = await signInWithEmailAndPassword(a, email, password);
  return credential.user;
}

export async function signInWithGoogle(): Promise<User | null> {
  const a = requireAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  const isIOS =
    typeof navigator !== 'undefined' &&
    /iPad|iPhone|iPod/.test(navigator.userAgent);

  if (isIOS) {
    await signInWithRedirect(a, provider);
    return null;
  }

  const credential = await signInWithPopup(a, provider);
  return credential.user;
}

export async function signOutUser(): Promise<void> {
  const a = requireAuth();
  await signOut(a);
}

export async function sendPasswordReset(email: string): Promise<void> {
  const a = requireAuth();
  await sendPasswordResetEmail(a, email);
}

export async function resendVerificationEmail(): Promise<void> {
  const a = requireAuth();
  if (!a.currentUser) {
    throw new Error('No signed in user');
  }
  await sendEmailVerification(a.currentUser);
}
