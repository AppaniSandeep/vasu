import React from 'react'

const TodoItem = ({todo}) => {
  return (
    <li>
        <input type="checkbox" />
        <span>{todo.task} {todo.priority}</span>
        <button>Delete</button>
    </li>
  )
}

export default TodoItem
