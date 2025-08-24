import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAqevECzfDknXkI1DfN59DsLcOZoOTV9jY",
  authDomain: "online-coures-system.firebaseapp.com",
  projectId: "online-coures-system",
  storageBucket: "online-coures-system.firebasestorage.app",
  messagingSenderId: "918780752103",
  appId: "1:918780752103:web:82eeb7370be951d0c3b242"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

export default app;