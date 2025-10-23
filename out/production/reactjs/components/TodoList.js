import React, { useState, useEffect } from 'react';
import TodoItem from './TodoItem';


function TodoList() {

  const defaultTodos = [
    { id: 1, text: 'Laptop Dell XPS 13 - 15.000.000đ', completed: true },
    { id: 2, text: 'iPhone 15 Pro Max - 28.000.000đ', completed: false },
    { id: 3, text: 'AirPods Pro 2 - 5.000.000đ', completed: false }
  ];

  
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('cart');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    return defaultTodos;
  });
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(todos));
    console.log('Đã lưu giỏ hàng vào localStorage!');
    console.log('Số sản phẩm:', todos.length);
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };


  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };


  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };


  const getFilteredTodos = () => {
    switch(filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="todo-container">
      <h1>Giỏ hàng</h1>
      <p className="description">Quản lý sản phẩm đã chọn</p>

      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Thêm sản phẩm vào giỏ..."
          className="todo-input"
        />
        <button type="submit" className="add-button">Thêm</button>
      </form>

      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          Tất cả ({todos.length})
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''} 
          onClick={() => setFilter('active')}
        >
          Chưa mua ({activeCount})
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Đã mua ({todos.length - activeCount})
        </button>
      </div>

      <div className="todos-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-message">Giỏ hàng trống</p>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TodoList;

