import { Card } from "./Card";
import "./NotStarted.css";

export function NotStarted({tasks, deleteTask, updateTask}) {
  return (
    <div className="column">
      <div className="not-started">
        <p className="title">Not Started</p>

          <Card 
            tasks={tasks} 
            updateTask={updateTask} 
            deleteTask={deleteTask}
          />
      </div>
    </div>
  );
}