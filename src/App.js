import React, { useState, useMemo } from 'react';
import './App.css';
import TodoHeader from './components/TodoHeader';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn Javascript', completed: true },
    { id: 2, text: 'Learn React', completed: true },
    { id: 3, text: 'Build a React App', completed: true },
    { id: 4, text: 'Learn Next.js', completed: false },
    { id: 5, text: 'Learn Next.js (typo in image)', completed: false },
    { id: 6, text: 'Learn Flutter', completed: false },
    { id: 7, text: 'Learn React Native', completed: false },
  ]);
  const [filter, setFilter] = useState('All');

  const addTodo = (text) => {
    if (text.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'Active':
        return todos.filter((todo) => !todo.completed);
      case 'Completed':
        return todos.filter((todo) => todo.completed);
      case 'All':
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="todo-app">
      <div className="todo-container">
        <TodoHeader />
        <TodoForm onAdd={addTodo} />
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
        />
      </div>
    </div>
  );
}

export default App;