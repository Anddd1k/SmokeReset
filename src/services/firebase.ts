import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signOut as firebaseSignOut } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { FIREBASE_CONFIG, COLLECTIONS } from '../config/firebase';

const app = getApps().length === 0 ? initializeApp(FIREBASE_CONFIG) : getApp();

export const getFirebaseAuth = () => getAuth(app);
export const getFirebaseDB = () => getFirestore(app);

export const syncUserDataToCloud = async (uid: string, data: any) => {
  try {
    const db = getFirebaseDB();
    const userDocRef = doc(db, COLLECTIONS.USERS || 'users', uid);
    await setDoc(userDocRef, data, { merge: true });
  } catch (error) {
    console.error('Error syncing user data to cloud:', error);
    throw error;
  }
};

export const loadUserDataFromCloud = async (uid: string) => {
  try {
    const db = getFirebaseDB();
    const userDocRef = doc(db, COLLECTIONS.USERS || 'users', uid);
    const docSnap = await getDoc(userDocRef);
    
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error loading user data from cloud:', error);
    throw error;
  }
};

export const signOutUser = async () => {
  try {
    const auth = getFirebaseAuth();
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};
