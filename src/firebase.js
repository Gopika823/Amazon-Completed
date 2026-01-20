import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDgive-UnZlfmwSTSYQgkNVxHV0Z_bE3m4",
  authDomain: "clone-61b10.firebaseapp.com",
  projectId: "clone-61b10",
  storageBucket: "clone-61b10.firebasestorage.app",
  messagingSenderId: "947098243220",
  appId: "1:947098243220:web:b0ba50486f181808a86481",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
