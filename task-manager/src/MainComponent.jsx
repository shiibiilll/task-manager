import { useState } from "react";
import { Modal } from "./modal/Modal";
import { Header } from "./components/Header";
import { NotStarted } from "./not started/NotStarted";
import { Progress } from "./pages/Progress";
import { Completed } from "./pages/Completed";

export function MainComponent({addTask, tasks, updateTask, deleteTask}) {
  const [showModal, setShowModal] = useState(false);

  function toggleModal() {
    if(showModal) {
      setShowModal(false)
    } else(setShowModal(true))
  }

  function closeModal() {
    setShowModal(false);
  }

  return(
    <>
      <div>
        <Header toggleModal={toggleModal}/>

        {showModal && <Modal closeModal={closeModal} addTask={addTask} />}

        <div className="content"> 
          <NotStarted 
            tasks={tasks} 
            updateTask={updateTask} 
            deleteTask={deleteTask}
          />
          <Progress/>
          <Completed/>
        </div>
      </div>
    </>
  )
}