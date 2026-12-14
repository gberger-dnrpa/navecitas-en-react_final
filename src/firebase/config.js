// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore } from "firebase/firestore";

import { getAuth } from "firebase/auth";



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBFa-Oa0LGUTCgcRKdAsA8oHRBl-iDRZiY",
  authDomain: "navecitas-bfe7c.firebaseapp.com",
  projectId: "navecitas-bfe7c",
  storageBucket: "navecitas-bfe7c.firebasestorage.app",
  messagingSenderId: "621073834201",
  appId: "1:621073834201:web:e540318f28d382bbf3dec8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);


//Login
const auth = getAuth(app);

export { db, auth };