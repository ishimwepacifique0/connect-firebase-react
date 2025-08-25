// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyATJhks0BdejDoiMz1iq2STFIpe73XbByU",
  authDomain: "e-comm-581a8.firebaseapp.com",
  projectId: "e-comm-581a8",
  storageBucket: "e-comm-581a8.firebasestorage.app",
  messagingSenderId: "1075658964646",
  appId: "1:1075658964646:web:2822e8fc5d88b3cb773e67"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const FIREBASE_APP = app;
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
export const FIREBASE_GOOGLE_PROVIDER  = new GoogleAuthProvider();