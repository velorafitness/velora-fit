import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc
} from 'firebase/firestore';
import { db } from '@/services/firebase';

export async function listFavorites(uid: string): Promise<string[]> {
  if (!db) return [];
  const ref = collection(db, 'users', uid, 'favorites');
  const snap = await getDocs(ref);
  return snap.docs.map((d) => d.id);
}

export async function addFavorite(
  uid: string,
  exerciseId: string
): Promise<void> {
  if (!db) throw new Error('Firestore not configured');
  const ref = doc(db, 'users', uid, 'favorites', exerciseId);
  await setDoc(ref, {
    exerciseId,
    addedAt: serverTimestamp()
  });
}

export async function removeFavorite(
  uid: string,
  exerciseId: string
): Promise<void> {
  if (!db) throw new Error('Firestore not configured');
  const ref = doc(db, 'users', uid, 'favorites', exerciseId);
  await deleteDoc(ref);
}
