import TaskCard from "./TaskCard";
import { addTask, deleteTask } from "../redux/taskSlice";
import { useDispatch, useSelector } from "react-redux";
import TaskForm from "./TaskForm";

function Column({ text }) {
  const dispatch = useDispatch();

  const columnKey = text.toLowerCase().includes("progress")
    ? "inProgress"
    : text.toLowerCase().includes("done")
    ? "done"
    : "todo";

  const tasks = useSelector((state) => state.tasks.columns[columnKey]);

  const handleAddtask = (text) => {
    dispatch(addTask(columnKey, text));
  };

  const handleDeleteTask = (id) => {
    dispatch(deleteTask({column:columnKey, id}));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <h2>{text}</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            text={task.text}
            onDelete={() => handleDeleteTask(task.id)}
          />
        ))}
      </div>
      <TaskForm onAdd={handleAddtask} />
    </div>
  );
}

export default Column;
