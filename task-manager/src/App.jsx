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
  
  const updateTaskStatus = (taskId, nextStatus) => {
    setTasks(
      tasks.map((task) => (task.id === taskId ? { ...task, status: nextStatus } : task))
    );
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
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