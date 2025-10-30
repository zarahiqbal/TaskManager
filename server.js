// import express from "express";
// import cors from "cors";
// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, getDocs, addDoc } from "firebase/firestore";

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Firebase setup
// const firebaseConfig = {
//   apiKey: "AIzaSyD0M33MGwL6KO1uissPa-GY4YZXRIDXU-s",
//   authDomain: "todo-list-c9f9e.firebaseapp.com",
//   projectId: "todo-list-c9f9e",
//   storageBucket: "todo-list-c9f9e.firebasestorage.app",
//   messagingSenderId: "860570814435",
//   appId: "1:860570814435:web:5c7c38590088dc6756c2d6"
// };

// const firebaseApp = initializeApp(firebaseConfig);
// const db = getFirestore(firebaseApp);

// // Routes
// app.get("/tasks", async (req, res) => {
//   const snapshot = await getDocs(collection(db, "tasks"));
//   const tasks = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//   res.json(tasks);
// });

// app.post("/tasks", async (req, res) => {
//   const { name, completed, date } = req.body;
//   const docRef = await addDoc(collection(db, "tasks"), { name, completed, date });
//   res.json({ id: docRef.id, name, completed, date });
// });
// app.get("/", (req, res) => {
//   res.send("Backend server is running successfully ✅");
// });
// // Start server
// app.listen(5000, () => console.log("Server running on port 5000"));


import express from "express";
import cors from "cors";
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const app = express();
app.use(cors());
app.use(express.json());

// Firebase setup
const firebaseConfig = {
  apiKey: "AIzaSyD0M33MGwL6KO1uissPa-GY4YZXRIDXU-s",
  authDomain: "todo-list-c9f9e.firebaseapp.com",
  projectId: "todo-list-c9f9e",
  storageBucket: "todo-list-c9f9e.firebasestorage.app",
  messagingSenderId: "860570814435",
  appId: "1:860570814435:web:5c7c38590088dc6756c2d6",
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend server is running successfully ✅");
});

// ✅ Get all tasks
app.get("/tasks", async (req, res) => {
  const snapshot = await getDocs(collection(db, "tasks"));
  const tasks = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  res.json(tasks);
});

// ✅ Add new task
app.post("/tasks", async (req, res) => {
  const { name, completed, date } = req.body;
  const docRef = await addDoc(collection(db, "tasks"), { name, completed, date });
  res.json({ id: docRef.id, name, completed, date });
});

// ✅ Delete task by ID
app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await deleteDoc(doc(db, "tasks", id));
    res.json({ success: true, id });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ success: false, message: "Failed to delete task" });
  }
});

// ✅ Start server
app.listen(5000, () => console.log("Server running on port 5000"));
