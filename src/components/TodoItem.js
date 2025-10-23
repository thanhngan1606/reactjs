import React from 'react';

// Component TodoItem - Nhận Props từ parent component
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      <span className="todo-text">{todo.text}</span>
      <button 
        onClick={() => onDelete(todo.id)} 
        className="delete-button"
      >
        Xóa
      </button>
    </div>
  );
}

export default TodoItem;

