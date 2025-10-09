import Column from "./Column";
import TaskForm from "./TaskForm";

function Board() {
  const coloumns = [
    { id: "todo", title: "To Do" },
    { id: "inprogress", title: "In Progress" },
    { id: "done", title: "Done" },
  ];
  return (
    <div style={{display:'flex', flexDirection:'column', gap:'20px', margin:'20px'}}>
  
  <TaskForm/>
    <div style={{border:"1px solid gray", display:'flex', gap:'30px', padding:'10px', borderRadius:'10px'}}>
      
      {coloumns.map((coloum) => (
        <Column key={coloum.id} text={coloum.title} />
      ))}
    </div></div>
  );
}


export default Board;