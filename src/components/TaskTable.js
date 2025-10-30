// function TaskTable({ tasks, setTasks}) {
//     const deleteTask = (idToDelete) => {
//     setTasks(tasks.filter(task => task.id !== idToDelete));
//   };
//   const toggleComplete = (id) => {
//     setTasks(
//       tasks.map(task =>
//         task.id === id ? { ...task, completed: !task.completed } : task
//       )
//     );
//   };
//   return (
//     <div>
//           <h2>Task Table</h2>

//     <table className='table'>
//       <thead>
//         <tr>
//           <th>Task Name</th>
//           <th>Task ID</th>
//           <th>Date</th>
//           <th>Completed</th>
//           <th>Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {tasks.map(task => (
//           <tr key={task.id}>
//             <td>{task.name}</td>
//             <td>{task.id}</td>
//             <td>{task.Date}</td>
//             <td>{task.completed ? '✔️' : 'No'}</td>
//             <td>
//               <button className='button button-hover' onClick={() => toggleComplete(task.id)}>
//                 {task.completed ? 'Undo' : 'Complete'}
//               </button>
//               <button className='button button-hover' onClick={() => deleteTask(task.id)}>
//                 Delete
//               </button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//     </div>
//   );
// }
// export default TaskTable;
// import { useEffect } from "react";
// import {
//   collection,
//   getDocs,
//   deleteDoc,
//   doc,
//   updateDoc,
// } from "firebase/firestore";
// import { db } from "../firebase";

// function TaskTable({ tasks, setTasks }) {
//   // ✅ Fetch all tasks from Firestore on load
//   useEffect(() => {
//     const fetchTasks = async () => {
//       const querySnapshot = await getDocs(collection(db, "tasks"));
//       const taskList = querySnapshot.docs.map((d) => ({
//         id: d.id,
//         ...d.data(),
//       }));
//       setTasks(taskList);
//     };

//     fetchTasks();
//   }, [setTasks]);

//   // ✅ Delete a task from Firestore
//   const deleteTask = async (idToDelete) => {
//     try {
//       await deleteDoc(doc(db, "tasks", idToDelete));
//       setTasks(tasks.filter((task) => task.id !== idToDelete));
//     } catch (e) {
//       console.error("Error deleting task: ", e);
//     }
//   };

//   // ✅ Toggle completion in Firestore
//   const toggleComplete = async (id) => {
//     const task = tasks.find((t) => t.id === id);
//     const updated = { ...task, completed: !task.completed };

//     try {
//       await updateDoc(doc(db, "tasks", id), { completed: updated.completed });
//       setTasks(
//         tasks.map((t) => (t.id === id ? updated : t))
//       );
//     } catch (e) {
//       console.error("Error updating task: ", e);
//     }
//   };

//   return (
//     <div>
//       <h2>Task Table</h2>
//       <table className="table">
//         <thead>
//           <tr>
//             <th>Task Name</th>
//             <th>Task ID</th>
//             <th>Date</th>
//             <th>Completed</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {tasks.map((task) => (
//             <tr key={task.id}>
//               <td>{task.name}</td>
//               <td>{task.id}</td>
//               <td>{task.Date}</td>
//               <td>{task.completed ? "✔️" : "No"}</td>
//               <td>
//                 <button
//                   className="button button-hover"
//                   onClick={() => toggleComplete(task.id)}
//                 >
//                   {task.completed ? "Undo" : "Complete"}
//                 </button>
//                 <button
//                   className="button button-hover"
//                   onClick={() => deleteTask(task.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default TaskTable;

// import { useEffect } from "react";
// import {
//   collection,
//   onSnapshot,
//   deleteDoc,
//   doc,
//   updateDoc,
// } from "firebase/firestore";
// import { db } from "../firebase";

// function TaskTable({ tasks, setTasks }) {
//   // ✅ Real-time sync with Firestore
//   useEffect(() => {
//     const unsubscribe = onSnapshot(collection(db, "tasks"), (snapshot) => {
//       const liveTasks = snapshot.docs.map((d) => ({
//         id: d.id,
//         ...d.data(),
//       }));
//       setTasks(liveTasks);
//     });

//     // cleanup listener on unmount
//     return () => unsubscribe();
//   }, [setTasks]);

//   // ✅ Delete a task
//   const deleteTask = async (idToDelete) => {
//     try {
//       await deleteDoc(doc(db, "tasks", idToDelete));
//     } catch (e) {
//       console.error("Error deleting task: ", e);
//     }
//   };

//   // ✅ Toggle completion
//   const toggleComplete = async (id) => {
//     try {
//       const task = tasks.find((t) => t.id === id);
//       await updateDoc(doc(db, "tasks", id), {
//         completed: !task.completed,
//       });
//     } catch (e) {
//       console.error("Error updating task: ", e);
//     }
//   };

//   return (
//     <div>
//       <h2>Task Table</h2>
//       <table className="table">
//         <thead>
//           <tr>
//             <th>Task Name</th>
//             <th>Task ID</th>
//             <th>Date</th>
//             <th>Completed</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {tasks.map((task) => (
//             <tr key={task.id}>
//               <td>{task.name}</td>
//               <td>{task.id}</td>
//               <td>{task.Date}</td>
//               <td>{task.completed ? "✔️" : "No"}</td>
//               <td>
//                 <button
//                   className="button button-hover"
//                   onClick={() => toggleComplete(task.id)}
//                 >
//                   {task.completed ? "Undo" : "Complete"}
//                 </button>
//                 <button
//                   className="button button-hover"
//                   onClick={() => deleteTask(task.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default TaskTable;
import { useEffect } from "react";

function TaskTable({ tasks, setTasks }) {
  // Fetch tasks from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch("http://localhost:5000/tasks");
        if (!response.ok) throw new Error("Failed to fetch tasks");

        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, [setTasks]);

  // Toggle complete locally
  const toggleComplete = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task (backend + frontend)
  const deleteTask = async (idToDelete) => {
    try {
      const response = await fetch(`http://localhost:5000/tasks/${idToDelete}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete task");

      setTasks(tasks.filter(task => task.id !== idToDelete));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div>
      <h2>Task Table</h2>

      <table className='table'>
        <thead>
          <tr>
            <th>Task Name</th>
            <th>Task ID</th>
            <th>Date</th>
            <th>Completed</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length > 0 ? (
            tasks.map(task => (
              <tr key={task.id}>
                <td>{task.name}</td>
                <td>{task.id}</td>
                <td>{task.date}</td>
                <td>{task.completed ? '✔️' : 'No'}</td>
                <td>
                  <button
                    className='button button-hover'
                    onClick={() => toggleComplete(task.id)}
                  >
                    {task.completed ? 'Undo' : 'Complete'}
                  </button>
                  <button
                    className='button button-hover'
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No tasks available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
