import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI1PnHYKThDAMmmlQFDdjSV-8nfHw_C-Q",
  authDomain: "chasebank-1d52c.firebaseapp.com",
  projectId: "chasebank-1d52c",
  storageBucket: "chasebank-1d52c.firebasestorage.app",
  messagingSenderId: "982478852082",
  appId: "1:982478852082:web:f2154fa8d8cb8a48b0656b",
  measurementId: "G-JMQVPD8P75"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
