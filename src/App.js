import React,{useState,useRef} from 'react';
import './App.css'


function App(){
  let nextid=useRef(3);
  let [inputtodo,updateinput]=useState("")
  const[todo,updatetodo]=useState(
    [
      {
        id:1,
        task:'react'
      },
      {
        id:2,
        task:'angular'
      },
      

  ]
)
 function addNewtodo(){
  if(inputtodo==''){
    alert("Empty Message")
  }

  

  else{
   let newTodos=[
      ...todo,
      {
        id:nextid.current++,
        task: inputtodo
      }
    ]
    updatetodo(newTodos);
    updateinput("")
  }
 }
 function deletetodo(id){
  let updatedtodos=todo.filter(
    (todo)=>{
      return todo.id!=id;
    }
  )
  updatetodo(updatedtodos)

  }
  return(
    <div className='container mt-5 w-50'>
      <h2 className='text-center'>TODOAPP</h2>
      <div className='input-group'>
        <input  className='form-control'type='text'value={inputtodo} onChange={(e)=>{
          let task=e.target.value;
          updateinput(task)

        }}/>
        <button className='btn btn-primary' onClick={()=>{
          addNewtodo()
        }}>Add</button>
      </div>
      <ul className='list-group mt-4'>
        {
          todo.map(
            (todo)=>{
              return(
                <li  key={todo.id}className='list-group-item'>
          <p>{todo.task}</p>
          <button className='btn' onClick={()=>{
            deletetodo(todo.id)
          }}>❌</button>
        </li>
        // <li className='list-group-item'>
        //   <p>todo2</p>
        //   <button className='btn'>❌</button>
        // </li>
                
              )
            }
          )
        }
      </ul>
      

    </div>
  )



}

export default App;