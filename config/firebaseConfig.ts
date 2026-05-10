import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ THIS is needed

const firebaseConfig = {
  apiKey: "AIzaSyC-1Wl8hO-H1GnjjsMjqhq7YvUwEBa97ZI",
  authDomain: "thread-c46e3.firebaseapp.com",
  projectId: "thread-c46e3",
  storageBucket: "thread-c46e3.firebasestorage.app",
  messagingSenderId: "791665874434",
  appId: "1:791665874434:web:ac1fd0e5ee1b15a0b8791b",
};

const app = initializeApp(firebaseConfig);

// 🔥 IMPORTANT
export const auth = getAuth(app);
