export function Card({ tasks, deleteTask }) {
  function handleDelete(index) {
    deleteTask(index)
  }

  return (
    <>
      {tasks.map((task, index) => (
        <div className="card" key={index}>
          <div className="task-count">
            <p>Task Number: {index + 1}</p>
          </div>

          <div className="task">
            <p>Task: {task.task}</p>
          </div>

          <div className="description">
            <p>Task Details: {task.description}</p>
          </div>

          <div className="card-buttons">
            <button>Move to In Progress</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        </div>
      ))}
    </>
  );
}