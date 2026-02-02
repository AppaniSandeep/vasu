import { useState } from "react"

const TodoForm = () => {
    const [task, setTask] = useState("")
    const [priority, setPriority] = useState("Low")

    const submitForm = (e) => {
        e.preventDefault()
        
    } 

  return (
    <form onSubmit={submitForm}>
        <input type="text" value={task} onChange={e => setTask(e.target.value)} />
        <select value={priority} onChange ={e => setPriority(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
        </select>
        <button type="submit">Add Task</button>
    </form>
  )
}

export default TodoForm
