import React from 'react'
import TodoItem from './TodoItem'

const TodoApp = (todos) => {
  return (
    <div>
        <h1>Todo Application</h1>
        <ul>
            {todos.map(eachTodo => (
                <TodoItem key={eachTodo.id} todo={eachTodo}/>
            ))}
        </ul>
    </div>
  )
}

export default TodoApp
