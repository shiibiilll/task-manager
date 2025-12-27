import { Card } from "../components/card/Card";

export function Completed({tasks, deleteTask, updateTaskStatus}) {
  return (
    <div className="column">
      <div className="completed">
        <p className="title">Completed</p>

        <Card 
          tasks={tasks}
          deleteTask={deleteTask}
          updateTaskStatus={updateTaskStatus}
        />
      </div>
    </div>
  );
}