// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Analytics is only available in web environment
// Removed getAnalytics() as it's not compatible with React Native
export const db = getFirestore(app);
export const auth = getAuth(app);