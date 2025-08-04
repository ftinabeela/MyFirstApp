// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDdXgKAIuDHBsFAf1t8NTD2z_E2DZhNkQI",
  authDomain: "firstproject-a5a22.firebaseapp.com",
  projectId: "firstproject-a5a22",
  storageBucket: "firstproject-a5a22.appspot.com",
  messagingSenderId: "784909223139",
  appId: "1:784909223139:web:60f3bda0673c415482b1d6",
  measurementId: "G-ZN9NE6NH2T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export {db}

