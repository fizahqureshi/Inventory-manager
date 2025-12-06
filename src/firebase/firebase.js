import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA5d4_Fi6ejlMtV2IMhhN-pnSwtUXK14O0",
  authDomain: "inventory-mangement-869d3.firebaseapp.com",
  projectId: "inventory-mangement-869d3",
  storageBucket: "inventory-mangement-869d3.firebasestorage.app",
  messagingSenderId: "281422269696",
  appId: "1:281422269696:web:9287c62bbd970de120b7e5",
  measurementId: "G-20LK8LVRHM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const db = getFirestore(app);
