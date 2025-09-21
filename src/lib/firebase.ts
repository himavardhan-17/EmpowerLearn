// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB861wVES7UstZbuoGd2VVJ8zHZ9QgBP-k",
  authDomain: "schools-9d112.firebaseapp.com",
  projectId: "schools-9d112",
  storageBucket: "schools-9d112.appspot.com",
  messagingSenderId: "1087170429529",
  appId: "1:1087170429529:web:a242f67f64aae245e66748",
  measurementId: "G-VRJHJKNSWT"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

if (typeof window !== 'undefined') {
  getAnalytics(app);
}


export { app, db };
