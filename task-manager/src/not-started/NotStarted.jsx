import { Card } from "../components/card/Card";
import "./NotStarted.css";

export function NotStarted({tasks, deleteTask, updateTaskStatus}) {
  return (
    <div className="column">
      <div className="not-started">
        <p className="title">Not Started</p>

          <div className="cards">
            <Card 
              tasks={tasks} 
              updateTaskStatus={updateTaskStatus} 
              deleteTask={deleteTask}
            />
          </div>
          {/* <div className="border"></div> */}
      </div>
    </div>
  );
};