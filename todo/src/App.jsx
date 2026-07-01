import { useEffect, useState } from "react";
import "./App.css";
import { TodoProvider } from "./contaxt/Context";
import Todos from "./componants/Todos";
import TodosList from "./componants/TodosList";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((old) => [
      {
        id: Date.now(),
        completed: false,
        ...todo,
      },
      ...old,
    ]);
  };

  const updateTodo = (id, todo) => {
    setTodos((old) =>
      old.map((oldTodo) =>
        oldTodo.id === id ? { ...oldTodo, ...todo } : oldTodo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((old) => old.filter((todo) => todo.id !== id));
  };

  const toggleForComplete = (id) => {
    setTodos((old) =>
      old.map((oldTodo) =>
        oldTodo.id === id
          ? {
            ...oldTodo,
            completed: !oldTodo.completed,
          }
          : oldTodo
      )
    );
  };

  const completedTodos = todos.filter((todo) => todo.completed).length;
  const pendingTodos = todos.length - completedTodos;

  const clearCompleted = () => {
    setTodos((old) => old.filter((todo) => !todo.completed));
  };

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));

    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider
      value={{
        todos,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleForComplete,
        clearCompleted,
      }}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black py-10 px-4">
        <div className="max-w-2xl mx-auto bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-3xl shadow-2xl p-8">
          <h1 className="text-5xl font-bold text-center text-white">
            📝 Task Manager
          </h1>

          <p className="text-center text-slate-400 mt-2">
            Organize your daily tasks efficiently
          </p>
          <div className="flex justify-between items-center mt-6 mb-4">
            <h2 className="text-xl text-white font-semibold">
              Tasks
            </h2>

            <span className="bg-indigo-600 text-white px-4 py-1 rounded-full">
              {todos.length}
            </span>
          </div>

          <div className="flex justify-between my-4">
            <span className="text-green-600">
              ✅ Completed: {completedTodos}
            </span>

            <span className="text-red-600">
              ⏳ Pending: {pendingTodos}
            </span>
          </div>

          <Todos />

          <div className="mt-6 space-y-4">
            {todos.length > 0 ? (
              todos.map((todo) => (
                <TodosList key={todo.id} todo={todo} />
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-600 rounded-xl">
                <p className="text-6xl">📋</p>

                <h2 className="text-white text-2xl mt-4">
                  No Tasks Yet
                </h2>

                <p className="text-slate-400 mt-2">
                  Add your first task above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;