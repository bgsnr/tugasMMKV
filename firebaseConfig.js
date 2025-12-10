
// Import the functions you need from the SDKs you need
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBJlA0bdvsNIZ5WxD83GRvA--Lkz_KK4eU",
  authDomain: "tryfirebase-b2108.firebaseapp.com",
  projectId: "tryfirebase-b2108",
  storageBucket: "tryfirebase-b2108.firebasestorage.app",
  messagingSenderId: "689911812404",
  appId: "1:689911812404:web:798c7e1cfbc7ff9ee85561",
  measurementId: "G-WDNLM9EPE2"
};

console.log('[FirebaseConfig] Config:', JSON.stringify(firebaseConfig, null, 2));

// Initialize Firebase
let app;
if (getApps().length === 0) {
  console.log('[FirebaseConfig] Initializing new App');
  app = initializeApp(firebaseConfig);
} else {
  console.log('[FirebaseConfig] Using existing App');
  app = getApp();
}

// Initialize Auth with persistence
let auth;
try {
  console.log('[FirebaseConfig] Initializing Auth with Persistence');
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
  console.log('[FirebaseConfig] Auth initialized successfully');
} catch (e) {
  console.log('[FirebaseConfig] Auth init failed (likely already initialized):', e.message);
  // If auth is already initialized (e.g. during hot reload), use the existing instance
  auth = getAuth(app);
  console.log('[FirebaseConfig] Retrieved existing Auth instance');
}

export { auth };

export const db = getFirestore(app);
