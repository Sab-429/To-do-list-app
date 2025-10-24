import { useState,useEffect} from "react";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { MdAutoDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [todo, setTodo] = useState([])
  const [todos,setTodos] = useState([])
  const [showfinished, setshowfinished] = useState(true)

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if(todostring){
    let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)
    }
  }, [])
  
   const savetols = (params) =>{
    localStorage.setItem("todos",JSON.stringify(todos))
  }

  const toggleFinished = (e) =>{
    setshowfinished(!showfinished)
  }

  const handleEdit = (e,id)=>{    
    let t = todos.filter(i=>i.id === id)
    setTodo(t[0].todo)
     let newTodos = todos.filter(item=>{
      return item.id !== id
    })
    setTodos(newTodos)
    savetols()
  }

  const handleDelete = (id)=>{
    let newTodos = todos.filter(item=>{
      return item.id !== id
    })
    setTodos(newTodos)
    savetols()
  }

  const handleAdd = ()=>{
    setTodos([...todos,{id : uuidv4(),todo,isCompleted:false}])
    setTodo("")
    savetols()
  }

  const handlechange = (e)=>{
     setTodo(e.target.value)
  }

  const handlecheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item =>{
      return item.id === id;
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    savetols()
  }
  

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5  rounded-xl p-3 bg-violet-400 min-h-[80vh] md:w-1/2">
        <h1 className='font-bold text-center text-2xl md:text-3xl'>Check Your Daily todoes</h1>
        <div className="addToDo my-5 flex flex-col sm:flex-row items-center gap-4">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input onChange = {handlechange} value = {todo}type="text" className="w-full bg-blue-50 rounded-lg px-5 py-1 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-violet-600"/>
          <button onClick = {handleAdd} disabled = {todo.length<=3}className="bg-violet-800 hover:bg-violet-950 px-6 py-2 text-sm sm:text-base font-bold text-white rounded-md w-full sm:w-auto">
            save
          </button>
        </div>
         <div className="flex items-center gap-2 mb-3"><input onChange = {toggleFinished}type="checkbox"checked={showfinished}  className="w-4 h-4 accent-violet-700"/> <label className="text-sm sm:text-base">Show Finished</label>
        </div>
        <h2 className="text-lg sm:text-xl font-bold mb-3">Your Todos</h2>
        <div className="todos space-y-3">
          {todos.length === 0 && (<div className="m-5 text-center text-gray-700 font-semibold">No Todos Added</div>)}
          {todos.map(item => {

             return (showfinished || !item.isCompleted) && <div key = {item.id} className="todo flex md:w-full my-3 break-words max-w-[1000px] sm:flex-row sm:items-center justify-between bg-violet-200 rounded-lg p-3 shadow-md">
               <div className='flex gap-5'>
              <input name = {item.id} onChange={handlecheckbox} type="checkbox" checked = {item.isCompleted} className="w-4 h-4 accent-violet-700" />
            <div className={`${item.isCompleted?"line-through":""}break-words max-w-[250px] sm:max-w-[400px]`}>{item.todo}</div>
            <div className="buttons flex h-full">
              <button onClick = {(e) => handleEdit(e,item.id)} className="bg-violet-800 hover:bg-violet-950  p-2 py-1 text-sm font-bold text-white rounded-md mx-1">
                <FaEdit/>
              </button>
              <button onClick = {()=>{handleDelete(item.id)}} className="bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1">
                <MdAutoDelete />
              </button>
            </div>
          </div>
          </div>
          })}
        </div>
      </div>
    </>
  );
}
export default App;
