import { Card } from "../components/card/Card";
import './progress.css';

export function Progress({ tasks, updateTaskStatus, deleteTask }) {
  return (
    <>
      <div className="progress">
        <p className="title">In Progress</p>
        <Card
          tasks={tasks}
          updateTaskStatus={updateTaskStatus}
          deleteTask={deleteTask}
        />
      </div>
    </>
  );
}
