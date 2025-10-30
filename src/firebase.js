// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";  
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyD0M33MGwL6KO1uissPa-GY4YZXRIDXU-s",
//   authDomain: "todo-list-c9f9e.firebaseapp.com",
//   projectId: "todo-list-c9f9e",
//   storageBucket: "todo-list-c9f9e.firebasestorage.app",
//   messagingSenderId: "860570814435",
//   appId: "1:860570814435:web:5c7c38590088dc6756c2d6"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase project configuration (replace with your own)
const firebaseConfig = {
  apiKey: "AIzaSyD0M33MGwL6KO1uissPa-GY4YZXRIDXU-s",
  authDomain: "todo-list-c9f9e.firebaseapp.com",
  projectId: "todo-list-c9f9e",
  storageBucket: "todo-list-c9f9e.firebasestorage.app",
  messagingSenderId: "860570814435",
  appId: "1:860570814435:web:5c7c38590088dc6756c2d6"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
const db = getFirestore(app);

// ✅ Export the database for use in other files
export { db };
