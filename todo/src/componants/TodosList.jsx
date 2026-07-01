import React, { useState } from "react";
import { useTodo } from "../contaxt/Context";

function TodosList({ todo }) {
  const [isTodoEdit, setIsTodoEdit] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  const {
    updateTodo,
    deleteTodo,
    toggleForComplete,
  } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, {
      ...todo,
      todo: todoMsg,
    });

    setIsTodoEdit(false);
  };

  const toggleForCompleted = () => {
    toggleForComplete(todo.id);
  };

  return (
    <div
className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
  todo.completed
    ? "bg-green-900/20 border-green-700"
    : "bg-slate-800 border-slate-700 hover:border-indigo-500"
}`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleForCompleted}
      />

      <input
        type="text"
        value={todoMsg}
        readOnly={!isTodoEdit}
        onChange={(e) => setTodoMsg(e.target.value)}
className={`flex-1 bg-transparent outline-none text-lg ${
  todo.completed
    ? "line-through text-slate-500"
    : "text-white"
}`}

      />

      <button
        onClick={() => {
          if (todo.completed) return;

          if (isTodoEdit) {
            editTodo();
          } else {
            setIsTodoEdit(true);
          }
        }}
        className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition"
      >
        {isTodoEdit ? "Save" : "Edit"}
      </button>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
      >
        Delete
      </button>
    </div>
  );
}

export default TodosList;