import { useState, useEffect } from "react";
import { MainComponent } from "./pages/MainComponent";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  });

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };
  
  const updateTaskStatus = (id, newStatus) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, status: newStatus } : task))
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <>
      <MainComponent 
        addTask={addTask} 
        tasks={tasks} 
        updateTaskStatus={updateTaskStatus}
        deleteTask={deleteTask}
      />
    </>
  );
};

export default App;