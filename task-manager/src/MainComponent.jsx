import { useState } from "react";
import { Modal } from "./modal";
import { Header } from "./components/Header";
import { NotStarted } from "./pages/notStarted";
import { Progress } from "./pages/Progress";
import { Completed } from "./pages/Completed";

export function MainComponent({addTask}) {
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
          <NotStarted/>
          <Progress/>
          <Completed/>
        </div>
      </div>
    </>
  )
}