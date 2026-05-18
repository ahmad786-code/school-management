import { create } from 'zustand';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { getDocument } from '../services/firestoreService';

export const useAuthStore = create((set) => ({
  user: null,
  profile: null,
  loading: true,
  error: '',
  login: async (email, password) => {
    set({ loading: true, error: '' });
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },
  logout: async () => {
    await signOut(auth);
    set({ user: null, profile: null });
  },
  init: () => onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      set({ user: null, profile: null, loading: false });
      return;
    }

    const profile = await getDocument('users', firebaseUser.uid);
    set({ user: firebaseUser, profile, loading: false });
  }),
}));
