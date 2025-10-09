import { useState } from "react";

function TaskForm({onAdd}) {

    const [task, setTask] = useState("");
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(task.trim()){
            onAdd(task);
            setTask("");
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        
        placeholder="Add new task.."
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid gray",
        }}
      />
      </form>
    </div>
  );
}

export default TaskForm;
