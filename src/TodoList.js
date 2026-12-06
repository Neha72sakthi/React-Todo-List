import { useState } from "react";
import AddingTask  from "./AddingTask";
import List from "./List"

function TodoList() {
  const [task, setTask] = useState("");
  const [adding, setAdding] = useState([]);

  function addTask() {
    if (task.trim() === "") {
      alert("Enter a task");
    }
    else {
      setAdding([...adding, task]);
      setTask("");
    }
  }
  function deleteTask(index) {
    setAdding(adding.filter((item, i) => i !== index));
  }
  
  return (
    <div className="container">
      <h1 className="text-center">To-Do List</h1>
      <div className="container d-flex justify-content-center align-items-center">
        <input type="text" className="form-control w-50" id="values" placeholder="Enter the list"
         value={task} onChange={(e) => setTask(e.target.value)} 
       style={{marginTop:'20px', textAlign:'center', border:'2px solid black' }} ></input>
       <div>
        <AddingTask addTask={addTask}/>
       
       </div>
          
      </div>
       <div className="container text-align center"><List adding={adding} deleteTask={deleteTask}/></div>
       
      
    </div>

  )
}
export default TodoList