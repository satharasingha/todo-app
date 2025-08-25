import React from 'react'
import { CheckCircle2, Circle, Trash2 } from 'lucide-react'

const TodoItems = ({ id, text, isComplete, deleteTodo, toggle }) => {
  return (
    <div
      className="flex items-center justify-between 
        bg-white dark:bg-gray-800 
        px-5 py-4 rounded-2xl shadow-md 
        mb-4 transition transform hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Left: toggle + text */}
      <div
        className="flex items-center gap-4 cursor-pointer flex-1"
        onClick={() => toggle(id)}
      >
        {isComplete ? (
          <CheckCircle2 size={26} className="text-green-500" />
        ) : (
          <Circle size={26} className="text-gray-400 hover:text-green-400 transition" />
        )}

        <p
          className={`text-lg font-medium tracking-wide ${
            isComplete
              ? 'line-through text-gray-400 dark:text-gray-500'
              : 'text-gray-700 dark:text-gray-200'
          }`}
        >
          {text}
        </p>
      </div>

      {/* Right: delete */}
      <button
        onClick={() => deleteTodo(id)}
        className="text-red-500 hover:text-red-600 active:scale-110 transition"
      >
        <Trash2 size={22} />
      </button>
    </div>
  )
}

export default TodoItems
