// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmI5skbHxmzAz3JMhvIuCbwhmB2vsG-_A",
  authDomain: "netflixgpt-44d7e.firebaseapp.com",
  projectId: "netflixgpt-44d7e",
  storageBucket: "netflixgpt-44d7e.firebasestorage.app",
  messagingSenderId: "738728757038",
  appId: "1:738728757038:web:fc0c5e090e3349ff0fdcbf",
  measurementId: "G-5ZGNPZMYVH",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth();
