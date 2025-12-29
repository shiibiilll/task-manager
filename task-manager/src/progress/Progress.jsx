import { Card } from "../components/card/Card";
import "./progress.css";

export function Progress({ tasks, updateTaskStatus, deleteTask }) {
  return (
    <>
      <div className="column">
        <div className="progress">
          <p className="title">In Progress</p>
          <div className="cards">
            <Card 
              tasks={tasks} 
              updateTaskStatus={updateTaskStatus} 
              deleteTask={deleteTask}
            />
          </div>
        </div>
      </div>
    </>
  );
}