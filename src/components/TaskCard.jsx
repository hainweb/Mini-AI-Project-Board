function TaskCard({text, onDelete}){
  return(
    <div style={{border:'1px solid gray', padding:'10px', borderRadius:'10px', width:'200px', boxShadow:'2px 2px 10px lightgray'}}>
      {text}
    <button onClick={ onDelete}>Delete</button>
    </div>
  )
}

export default TaskCard;