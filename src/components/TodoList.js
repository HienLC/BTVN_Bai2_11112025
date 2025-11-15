import React from 'react';
import './TodoList.css';

const TodoItem = ({ todo, onToggle }) => (
  <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
    <label className="todo-label">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      <span className="todo-text">{todo.text}</span>
    </label>
  </li>
);

function TodoList({ todos, onToggle, filter, onFilterChange, activeCount }) {
  return (
    <div className="todo-list-section">
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
        ))}
      </ul>
      <div className="todo-footer">
        <div className="status-info">
          <span className="plus-icon">+ Q</span>
          <span className="items-left">{activeCount} items left</span>
        </div>
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
            onClick={() => onFilterChange('All')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === 'Active' ? 'active' : ''}`}
            onClick={() => onFilterChange('Active')}
          >
            Active
          </button>
          <button
            className={`filter-btn ${filter === 'Completed' ? 'active' : ''}`}
            onClick={() => onFilterChange('Completed')}
          >
            Completed
          </button>
        </div>
      </div>
      <p className="cancel-text">Press 'Esc' to cancel</p>
    </div>
  );
}

export default TodoList;