import React, { useState } from "react";
import { useTodo } from "../contaxt/Context";

function Todos() {
  const [todo, SetTodo] = useState("");

  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();

    if (!todo.trim()) return;

    addTodo({
      todo,
      completed: false,
    });

    SetTodo("");
  };

  return (
    <form onSubmit={add} className="flex gap-3">
      <input
        type="text"
        placeholder="Write Todo..."
        className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 transition"

        value={todo}
        onChange={(e) => SetTodo(e.target.value)}
      />

      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg">
        Add
      </button>
    </form>
  );
}

export default Todos;