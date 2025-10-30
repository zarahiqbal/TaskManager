// import './App.css';
// import { useState } from 'react';
// import InputFields from './components/InputFields';
// import ToggleOptions from './components/ToggleAction';
// import TaskTable from './components/TaskTable';
// function App() {
//   const [tasks, setTasks] = useState([]);
//   return (
//     <div className=" App">
//          <header className="App-header">
//            <h1>TO DO LIST</h1>
//            <div className='content-container'>
//             <div className='input-section'>
//            <InputFields 
//             tasks={tasks}
//             setTasks={setTasks}
//            />
//            </div>
//            <div className='table-section'>
//            <TaskTable
//              tasks={tasks}
//              setTasks={setTasks}
//            />
//            </div>
           
//             </div> <ToggleOptions
//             tasks={tasks}
//            /> 
//          </header>
//     </div>
//   );}export default App;


import './App.css';
import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore'; // 👈 Import Firestore helpers
import { db } from './firebase'; // 👈 Import your Firestore instance
import InputFields from './components/InputFields';
import ToggleOptions from './components/ToggleAction';
import TaskTable from './components/TaskTable';

function App() {
  const [tasks, setTasks] = useState([]);

  // 🔹 Fetch tasks from Firestore when the app loads
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'tasks'));
        const loadedTasks = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTasks(loadedTasks);
        console.log('Tasks loaded from Firestore:', loadedTasks);
      } catch (error) {
        console.error('Error loading tasks:', error);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>TO DO LIST</h1>
        <div className="content-container">
          <div className="input-section">
            <InputFields tasks={tasks} setTasks={setTasks} />
          </div>

          <div className="table-section">
            <TaskTable tasks={tasks} setTasks={setTasks} />
          </div>
        </div>

        <ToggleOptions tasks={tasks} />
      </header>
    </div>
  );
}

export default App;
