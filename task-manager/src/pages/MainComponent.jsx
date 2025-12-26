import { useState } from "react";
import { Modal } from "../components/modal/Modal";
import { Header } from "../header/Header";
import { NotStarted } from "../not-started/NotStarted";
import { Progress } from "../progress/Progress";
import { Completed } from "../completed/Completed";

export function MainComponent({
  addTask,
  tasks,
  updateTaskStatus,
  deleteTask,
}) {
  const [showModal, setShowModal] = useState(false);

  function toggleModal() {
    if (showModal) {
      setShowModal(false);
    } else setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  const notStartedTasks = tasks.filter((task) => task.status === "not-started");

  const inProgressTasks = tasks.filter((task) => task.status === "in-progress");

  const completedTasks = tasks.filter((task) => task.status === "completed");

  return (
    <>
      <div>
        <Header toggleModal={toggleModal} />

        {showModal && <Modal closeModal={closeModal} addTask={addTask} />}

        <div className="content">
          <NotStarted
            tasks={notStartedTasks}
            updateTaskStatus={updateTaskStatus}
            deleteTask={deleteTask}
          />
          <Progress
            tasks={inProgressTasks}
            updateTaskStatus={updateTaskStatus}
            deleteTask={deleteTask}
          />
          <Completed 
            tasks={completedTasks}
            updateTaskStatus={updateTaskStatus}
            deleteTask={deleteTask}
          />
        </div>
      </div>
    </>
  );
};