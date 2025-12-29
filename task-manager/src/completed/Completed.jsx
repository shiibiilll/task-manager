import { Card } from "../components/card/Card";
import './completed.css';

export function Completed({tasks, deleteTask, updateTaskStatus}) {
  return (
    <div className="column">
      <div className="completed">
        <p className="title">Completed</p>

        <div className="cards">
          <Card 
            tasks={tasks} 
            updateTaskStatus={updateTaskStatus} 
            deleteTask={deleteTask}
          />
        </div>
      </div>
    </div>
  );
}