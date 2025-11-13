import React, { useState, useEffect } from 'react';

export default function TodoApp() {
  // Load todos from localStorage if available, otherwise start empty
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [inputValue, setInputValue] = useState('');
  const [showCompleted, setShowCompleted] = useState(false);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const getCurrentDate = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const now = new Date();
    const dayName = days[now.getDay()];
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const year = now.getFullYear();
    return { dayName, dateString: `${month}-${day}-${year}` };
  };

  const { dayName, dateString } = getCurrentDate();

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const clearAll = () => {
    setTodos([]);
  };

  const toggleShowCompleted = () => {
    setShowCompleted(!showCompleted);
  };

  const pendingCount = todos.filter(todo => !todo.completed).length;
  const displayedTodos = showCompleted ? todos : todos.filter(todo => !todo.completed);

  return (
    <div className="min-h-screen bg-linear-to-br from-red-300 to-red-500 flex items-center justify-center p-4">
      <div className="bg-gray-100 rounded-lg shadow-2xl w-full max-w-md p-8">
        <div className="mb-6">
          <h1 className="text-red-500 text-2xl font-light">{dayName}</h1>
          <h2 className="text-red-500 text-2xl font-light">{dateString}</h2>
        </div>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Enter Your Task"
            className="flex-1 px-4 py-3 border border-gray-300 rounded bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:border-gray-400"
          />
          <button
            onClick={addTodo}
            className="w-12 h-12 bg-gray-300 hover:bg-gray-400 rounded flex items-center justify-center text-white text-2xl font-light transition-colors"
          >
            +
          </button>
        </div>

        <p className="text-gray-600 mb-4">
          {todos.length === 0
            ? 'No todos yet'
            : `You have ${pendingCount} pending ${pendingCount === 1 ? 'item' : 'items'}`}
        </p>

        <div className="space-y-2 mb-8">
          {displayedTodos.map(todo => (
            <div
              key={todo.id}
              className="flex items-center gap-3 bg-gray-200 hover:bg-gray-300 p-4 rounded cursor-pointer transition-colors"
              onClick={() => toggleTodo(todo.id)}
            >
              <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                todo.completed ? 'bg-green-500 border-green-500' : 'bg-white border-gray-400'
              }`}>
                {todo.completed && (
                  <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                )}
              </div>
              <span className={`text-gray-700 ${todo.completed ? 'line-through opacity-60' : ''}`}>
                {todo.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6">
          <button
            onClick={toggleShowCompleted}
            className="text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            {showCompleted ? 'Hide Complete' : 'Show Complete'}
          </button>
          <button
            onClick={clearAll}
            className="text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
}
