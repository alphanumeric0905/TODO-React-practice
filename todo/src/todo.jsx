import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

export default function Todo() {
  let [todos, setTodos] = useState([{ task: "stay alive", id: uuidv4(), done: false }])
  let [newTask, setNewTask] = useState("")

  let updateTask = (e) => {
    setNewTask(e.target.value)
  }

  let addTask = () => {
    if (newTask.trim() !== "") {
      setTodos([...todos, { task: newTask, id: uuidv4(), done: false }])
      setNewTask("")
    }
  }

  let deleteTodo = (id) => {
    let afterDel = todos.filter((todo) => todo.id !== id)
    setTodos(afterDel)
  }

  let toggleDone = (id) => {
    let updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    )
    setTodos(updatedTodos)
  }

  return (
    <>
      <div>
        <h1>TODO LIST</h1>
        <input
          placeholder="Enter any task"
          value={newTask}
          onChange={updateTask}
        />
        <button onClick={addTask}>Add Task</button>
        <hr />
        <h3>Tasks to do:</h3>
        {todos.length > 0 ? (
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>
                <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>
                  {todo.task}
                </span>
                <button onClick={() => toggleDone(todo.id)}>
                  {todo.done ? "Undo" : "Mark as Done"}
                </button>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No tasks left 🎉</p>
        )}
      </div>
    </>
  )
}
