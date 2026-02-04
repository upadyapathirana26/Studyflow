import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAPtsAmLAE2y400_jpcNtKJJl-Asp-2Yx8",
  authDomain: "studyflow-9f75d.firebaseapp.com",
  projectId: "studyflow-9f75d",
  storageBucket: "studyflow-9f75d.firebasestorage.app",
  messagingSenderId: "79047580785",
  appId: "1:79047580785:web:af85e53f7f388b4554cfd0"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
