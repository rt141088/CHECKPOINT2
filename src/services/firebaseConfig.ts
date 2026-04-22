import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDcsO8MyH7x1xsEUU28nrqp1Gf_ZiIi31E",
  authDomain: "checkpoint2-7e9c7.firebaseapp.com",
  projectId: "checkpoint2-7e9c7",
  storageBucket: "checkpoint2-7e9c7.firebasestorage.app",
  messagingSenderId: "283730540949",
  appId: "1:283730540949:web:deda41339e77f2c2c45e9c",
  measurementId: "G-DQTHJ06F4G"
};

const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);


export const db = getFirestore(app);




