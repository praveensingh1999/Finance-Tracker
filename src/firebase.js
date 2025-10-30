// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAyK7O7rkhVJ_w8UhJSZnc4Y8NHL38kXk4",
  authDomain: "finance-app-71a90.firebaseapp.com",
  projectId: "finance-app-71a90",
  storageBucket: "finance-app-71a90.firebasestorage.app",
  messagingSenderId: "409208174105",
  appId: "1:409208174105:web:dd4eeeff7e7f7c64865c88",
  measurementId: "G-GCPJ8E8PEZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export {db, auth,provider, doc, setDoc};