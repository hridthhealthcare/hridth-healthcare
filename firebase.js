
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDL3Ot9FROrXWf0KrrkDyhQpCc7bpJDppM",
  authDomain: "hridth-healthcare.firebaseapp.com",
  projectId: "hridth-healthcare",
  storageBucket: "hridth-healthcare.firebasestorage.app",
  messagingSenderId: "225432091444",
  appId: "1:225432091444:web:27a89a2c201a522f8a0361",
  measurementId: "G-M9GVJ01KBQ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const ready = Promise.resolve(); 
export default app;
