// import { useRef } from "react";

// function InputFields({tasks, setTasks}) {
 
//   const inputValueRef = useRef('');
//   const inputDateRef = useRef('');
//   const addTask = () => {
//     const inputValue = inputValueRef.current.value;
//     const inputDate = inputDateRef.current.value;
//     if (inputValue.trim() === '' || inputDate === '') {
//       alert("Please enter task and date for the task.");
//     } else {
//       const newTask = {
//         id: 1 + Math.floor(Math.random() * 10000),  
//         name: inputValue.trim(),
//         completed: false,
//         Date: inputDate,
//       };        
//       setTasks([...tasks, newTask]);
//     inputValueRef.current.value = '';
//     inputDateRef.current.value = '';
//     }
//   };

//   return(
//     <div>
//       <h1>INPUT</h1>
//             <input
//               className='input'
//               type="text"
//               ref={inputValueRef}
//               placeholder="Enter a task"
//             />
//             <input
//               className='input'
//               type="date"
//               ref ={inputDateRef}
//               placeholder="Select a date"   
//               />
//             <button className='button button-hover' onClick={addTask}>Add Task</button>
//           </div>    
//   );
// }
// export default InputFields;


// import { useRef } from "react";
// import { collection, addDoc } from "firebase/firestore";
// import { db } from "../firebase";

// function InputFields({ tasks, setTasks }) {
//   const inputValueRef = useRef("");
//   const inputDateRef = useRef("");

//   const addTask = async () => {
//     const inputValue = inputValueRef.current.value;
//     const inputDate = inputDateRef.current.value;

//     if (inputValue.trim() === "" || inputDate === "") {
//       alert("Please enter task and date for the task.");
//       return;
//     }

//     // Create new task object
//     const newTask = {
//       name: inputValue.trim(),
//       completed: false,
//       Date: inputDate,
//     };

//     try {
//       // ✅ Add to Firestore
//       const docRef = await addDoc(collection(db, "tasks"), newTask);
//       newTask.id = docRef.id; // Firestore gives a unique ID

//       // ✅ Update local state
//       setTasks([...tasks, newTask]);

//       inputValueRef.current.value = "";
//       inputDateRef.current.value = "";
//     } catch (e) {
//       console.error("Error adding task: ", e);
//     }
//   };

//   return (
//     <div>
//       <h1>INPUT</h1>
//       <input
//         className="input"
//         type="text"
//         ref={inputValueRef}
//         placeholder="Enter a task"
//       />
//       <input
//         className="input"
//         type="date"
//         ref={inputDateRef}
//         placeholder="Select a date"
//       />
//       <button className="button button-hover" onClick={addTask}>
//         Add Task
//       </button>
//     </div>
//   );
// }

// export default InputFields;



import { useRef } from "react";

function InputFields({ tasks, setTasks }) {
  const inputValueRef = useRef('');
  const inputDateRef = useRef('');

  const addTask = async () => {
    const inputValue = inputValueRef.current.value;
    const inputDate = inputDateRef.current.value;

    if (inputValue.trim() === '' || inputDate === '') {
      alert("Please enter task and date for the task.");
      return;
    }

    // Prepare task object
    const newTask = {
      name: inputValue.trim(),
      completed: false,
      date: inputDate,
    };

    try {
      // Send POST request to backend
      const response = await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const savedTask = await response.json();

      // Update React state with the new task
      setTasks([...tasks, savedTask]);

      // Clear input fields
      inputValueRef.current.value = '';
      inputDateRef.current.value = '';
    } catch (error) {
      console.error("Error adding task:", error);
      alert("Error adding task. Please try again.");
    }
  };

  return (
    <div>
      <h1>INPUT</h1>
      <input
        className='input'
        type="text"
        ref={inputValueRef}
        placeholder="Enter a task"
      />
      <input
        className='input'
        type="date"
        ref={inputDateRef}
        placeholder="Select a date"
      />
      <button className='button button-hover' onClick={addTask}>
        Add Task
      </button>
    </div>
  );
}

export default InputFields;
