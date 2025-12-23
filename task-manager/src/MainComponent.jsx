import { useState } from "react";
import { Modal } from "./modal";
import { Header } from "./components/Header";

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
          <div className="not-started">
            <p className="title">Not Started</p>
          </div>

          <div className="progress">
            <p className="title">In Progress</p>
          </div>

          <div className="completed">
            <p className="title">Completed</p>
          </div>
        </div>
      </div>
    </>
  )
}