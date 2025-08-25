import React, { useRef, useState, useEffect } from 'react'
import { PlusCircle } from 'lucide-react'
import TodoItems from './TodoItems'

const Todo = () => {
  const [todoList, setTodoList] = useState(() => {
    // Load from localStorage on first render
    const saved = localStorage.getItem('todoList')
    return saved ? JSON.parse(saved) : []
  })

  const inputRef = useRef()

  // Save todos to localStorage whenever todoList changes
  useEffect(() => {
    localStorage.setItem('todoList', JSON.stringify(todoList))
  }, [todoList])

  const add = () => {
    const inputText = inputRef.current.value.trim()
    if (inputText === '') return

    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
    }

    setTodoList((prev) => [...prev, newTodo])
    inputRef.current.value = ''
  }

  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggle = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
      )
    )
  }

  return (
    <div className="bg-white shadow-2xl w-11/12 max-w-md flex flex-col p-8 min-h-[600px] rounded-2xl">
      {/* Header */}
      <h1 className="text-4xl font-bold text-center text-emerald-950 mb-6">
        ToDo List
      </h1>

      {/* Input + Button */}
      <div className="flex items-center my-4 bg-gray-100 rounded-full px-4 py-2 shadow-inner">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a new task..."
          className="bg-transparent flex-1 h-12 pl-3 text-gray-700 placeholder:text-gray-500 focus:outline-none"
        />
        <button
          onClick={add}
          className="flex items-center gap-2 px-4 py-2 text bg-emerald-950 text-white rounded-full transition-all"
        >
          <PlusCircle size={20} /> Add
        </button>
      </div>

      {/* Task items */}
      <div className="mt-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {todoList.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            No tasks yet. Add one above 👆
          </p>
        ) : (
          todoList.map((item) => (
            <TodoItems
              key={item.id}
              id={item.id}
              text={item.text}
              isComplete={item.isComplete}
              deleteTodo={deleteTodo}
              toggle={toggle}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Todo
