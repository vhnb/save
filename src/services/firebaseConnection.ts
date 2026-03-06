import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBQTFkcNTypimEmwovtbIWesisrr7BjT0k",
  authDomain: "save-7cf44.firebaseapp.com",
  projectId: "save-7cf44",
  storageBucket: "save-7cf44.firebasestorage.app",
  messagingSenderId: "514340142765",
  appId: "1:514340142765:web:4a6972b29743ee6fdb5024"
}

const firebaseApp = initializeApp(firebaseConfig)
const db = getFirestore(firebaseApp)
const auth = getAuth(firebaseApp)

export { db, auth }