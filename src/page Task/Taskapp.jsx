import React, { useState } from "react";

function TaskApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-4 text-center">Task App</h1>
        
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add a new task"
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-grow px-4 py-2 rounded-md bg-white text-gray-900 focus:outline-none"
          />
          <button
            onClick={addTask}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition"
          >
            Add
          </button>
        </div>

        <ul className="space-y-3 max-h-96 overflow-y-auto">
          {tasks.length === 0 && (
            <p className="text-gray-400 text-center">No tasks yet. Add one above!</p>
          )}
          {tasks.map(({ id, text, completed }) => (
            <li
              key={id}
              className="flex items-center justify-between bg-gray-700 rounded-md px-4 py-2"
            >
              <label className="flex items-center gap-3 cursor-pointer select-none flex-grow">
                <input
                  type="checkbox"
                  checked={completed}
                  onChange={() => toggleComplete(id)}
                  className="w-5 h-5 rounded border-gray-300 focus:ring-indigo-500"
                />
                <span className={`text-white ${completed ? "line-through text-gray-400" : ""}`}>
                  {text}
                </span>
              </label>
              <button
                onClick={() => deleteTask(id)}
                className="text-red-500 hover:text-red-700 transition"
                aria-label="Delete task"
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TaskApp;
