
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })

  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (input.trim() === '') return

    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      done: false
    }

    setTodos([...todos, newTodo])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="app">
      <div className="todo-box">
        <h1>My Todo List</h1>
        <p>Organise your day, one task at a time.</p>

        <div className="input-area">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          />
          <button onClick={addTodo}>Add Task</button>
        </div>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task!</p>
          ) : (
            todos.map((todo) => (
              <div className="todo-item" key={todo.id}>
                <label className={todo.done ? 'completed' : ''}>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  {todo.text}
                </label>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <p className="task-count">
          Total Tasks: {todos.length} | Completed: {todos.filter((todo) => todo.done).length}
        </p>
      </div>
    </div>
  )
}

export default App
