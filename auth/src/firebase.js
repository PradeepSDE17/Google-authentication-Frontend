// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA3jkD8TjyS6h3vAOOI0t163Iy6AMy-kcU",
  authDomain: "travelnadge.firebaseapp.com",
  projectId: "travelnadge",
  storageBucket: "travelnadge.firebasestorage.app",
  messagingSenderId: "668741023557",
  appId: "1:668741023557:web:42ab37952466f29b69302c",
  measurementId: "G-NY1XMXQNT4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup };
