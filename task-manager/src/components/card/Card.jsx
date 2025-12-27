import './card.css';

export function Card({ tasks, deleteTask, updateTaskStatus }) {
  function handleDelete(id) {
    deleteTask(id);
  }
  return (
    <>
      {tasks.map((task, index) => (
        <div className="card" key={task.id}>
          <div className="task-count">
            <p>Task Number: {index + 1}</p>
          </div>

          <div className="task">
            <p>Task Name: {task.task}</p>
          </div>

          <div className="description">
            <p>Task Details: {task.description}</p>
          </div>

          <div className="card-buttons">
            {(() => {
              let nextStatus = null;
                if (task.status === "not-started") {
                  nextStatus = 'in-progress';
                } else if (task.status === 'in-progress') {
                  nextStatus = 'completed';
                }
                   else {
                  nextStatus = null;
                }
                  
              if (nextStatus) {
                return (
                  <button onClick={() => updateTaskStatus(task.id, nextStatus)}>
                    {nextStatus === "in-progress" ? "Start" : "Completed"}
                  </button>
                );
              }

              return null;
            })()}

            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        </div>
      ))}
    </>
  );
};