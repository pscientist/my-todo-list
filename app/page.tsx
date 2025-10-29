"use client";

import React, { useState, useEffect } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState<{ id: number, text: string, completed: boolean }[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [filter, setFilter] = useState<string | null>('all'); // all, active, completed
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState<string>('');

  // Load initial todos
  useEffect(() => {
    setTodos([]);
  }, []);

  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
  };

  const startEditing = (id: number, text: string) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id: number) => {
    if (editingText.trim() === '') {
      deleteTodo(id);
    } else {
      const updatedTodos = todos.map(todo =>
        todo.id === id ? { ...todo, text: editingText } : todo
      );
      setTodos(updatedTodos);
    }
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, id: number) => {
    if (e.key === 'Enter') saveEdit(id);
    if (e.key === 'Escape') cancelEdit();
  };

  const clearCompleted = () => {
    const updatedTodos = todos.filter(todo => !todo.completed);
    setTodos(updatedTodos);
  };

  const toggleAll = () => {
    const allCompleted = todos.every(todo => todo.completed);
    const updatedTodos = todos.map(todo => ({
      ...todo,
      completed: !allCompleted
    }));
    setTodos(updatedTodos);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodoCount = todos.filter(todo => !todo.completed).length;
  const completedTodoCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-6xl font-thin text-center text-red-200 mb-8">todos</h1>

        <div className="bg-white shadow-lg">
          {/* Input */}
          <div className="relative">
            {todos.length > 0 && (
              <button
                type="button"
                onClick={toggleAll}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-300 hover:text-gray-600"
                data-cy="toggle-all"
              >
                ❯
              </button>
            )}
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="What needs to be done?"
              className="new-todo w-full py-4 px-16 text-2xl border-b border-gray-200 focus:outline-none placeholder-gray-300 italic"
              data-cy="new-todo"
            />
          </div>

          {/* Todo List */}
          {filteredTodos.length > 0 && (
            <ul className="todo-list" data-cy="todo-list">
              {filteredTodos.map(todo => (
                <li
                  key={todo.id}
                  className={`group border-b border-gray-200 ${todo.completed ? 'completed' : ''}`}
                  data-cy="todo-item"
                >
                  {editingId === todo.id ? (
                    <input
                      type="text"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onBlur={() => saveEdit(todo.id)}
                      onKeyDown={(e) => handleEditKeyDown(e, todo.id)}
                      className="edit w-full py-4 px-16 text-2xl focus:outline-none border-2 border-gray-300"
                      data-cy="edit-input"
                      autoFocus
                    />
                  ) : (
                    <div className="flex items-center py-4 px-4 hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="toggle w-8 h-8 mr-4 cursor-pointer"
                        data-cy="toggle"
                      />
                      <label
                        onDoubleClick={() => startEditing(todo.id, todo.text)}
                        className={`flex-1 text-2xl cursor-pointer ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                          }`}
                        data-cy="todo-label"
                      >
                        {todo.text}
                      </label>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="destroy text-red-400 hover:text-red-600 text-3xl opacity-0 group-hover:opacity-100 transition-opacity ml-4"
                        data-cy="destroy"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* Footer */}
          {todos.length > 0 && (
            <div className="flex items-center justify-between py-3 px-4 text-sm text-gray-500">
              <span className="todo-count" data-cy="todo-count">
                {activeTodoCount} {activeTodoCount === 1 ? 'item' : 'items'} left
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-2 py-1 rounded border ${filter === 'all' ? 'border-red-300' : 'border-transparent'
                    } hover:border-red-200`}
                  data-cy="filter-all"
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('active')}
                  className={`px-2 py-1 rounded border ${filter === 'active' ? 'border-red-300' : 'border-transparent'
                    } hover:border-red-200`}
                  data-cy="filter-active"
                >
                  Active
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-2 py-1 rounded border ${filter === 'completed' ? 'border-red-300' : 'border-transparent'
                    } hover:border-red-200`}
                  data-cy="filter-completed"
                >
                  Completed
                </button>
              </div>

              {completedTodoCount > 0 && (
                <button
                  onClick={clearCompleted}
                  className="hover:underline"
                  data-cy="clear-completed"
                >
                  Clear completed
                </button>
              )}
            </div>
          )}
        </div>

        <div className="text-center mt-8 text-sm text-gray-400">
          <p>Double-click to edit a todo</p>
          <p className="mt-2">Created for Cypress testing practice</p>
        </div>
      </div>
    </div>
  );
}