import { useState, useEffect } from "react";
import { MainComponent } from "./MainComponent";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  })

  const addTask = (task) => {
    setTasks([...tasks, task]);
  }

  const updateTask = () => {

  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((task, i) => i !== index));
  }

  return (
    <>
      <MainComponent 
        addTask={addTask} 
        tasks={tasks} 
        updateTask={updateTask} 
        deleteTask={deleteTask}
      />
    </>
  );
}

export default App;