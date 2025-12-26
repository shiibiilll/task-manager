import { useState, } from 'react';
import './Modal.css';

export function Modal({closeModal, addTask}) {
  const [task, setTask] = useState('');
  const [description, setDescription] = useState('');

  function saveInputText(event) {
    setTask(event.target.value)
  };

  function saveDescriptionText(event) {
    setDescription(event.target.value);
  };

  function handleSubmit(event) {
    event.preventDefault();

    addTask({
      id: crypto.randomUUID(),
      task: task,
      description: description,
      status: 'not-started'
    });

    closeModal();
  };

  return(
    <>
      <form onSubmit={handleSubmit}>
        <div className="modal-backdrop">
          <div className="modal">

            <p>Add your task</p>
            <input type="text" onChange={saveInputText}/>

            <p>Add a discription</p>
            <input type="text" onChange={saveDescriptionText}/>

            <button>Submit</button>

            <button type='button' onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      </form>
    </>
  );
};