// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBCj7cZLmfQFT5yCv8FEHP2BlSn-qiJlzc",
  authDomain: "test-2026-2-g1.firebaseapp.com",
  projectId: "test-2026-2-g1",
  storageBucket: "test-2026-2-g1.firebasestorage.app",
  messagingSenderId: "702717346878",
  appId: "1:702717346878:web:144b56eaa7889533d17d6f",
  measurementId: "G-3J5N8RZPB6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
