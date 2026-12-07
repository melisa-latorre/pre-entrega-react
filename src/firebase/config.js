import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDgHCk0hHJKV_QJ7QQN8zpwy5ICwI-SF6c",
  authDomain: "entregafinal-react-2f399.firebaseapp.com",
  projectId: "entregafinal-react-2f399",
  storageBucket: "entregafinal-react-2f399.firebasestorage.app",
  messagingSenderId: "483119327107",
  appId: "1:483119327107:web:7c4814003072fb9df338b6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);