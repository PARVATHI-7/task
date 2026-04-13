// import { useState } from "react";

// function App() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const addTask = () => {
//     if (task.trim() === "") return;

//     setTasks([...tasks, task]);
//     setTask("");
//   };

//   return (
//     <div>
//       <h2>Task Tracker</h2>

//       <input
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         placeholder="Enter task"
//       />

//       <button onClick={addTask}>Add Task</button>

//       <ul>
//         {tasks.map((t, i) => (
//           <li key={i}>{t}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

import Child from "./Child";

function App() {
  const text = "Hello from Parent";

  return (
    <div>
      <Child message={text} />
    </div>
  );
}

export default App;