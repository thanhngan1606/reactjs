import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import TodoList from './components/TodoList';
import About from './components/About';
import Counter from './components/Counter';


function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navigation Bar - Sử dụng JSX */}
        <nav className="navbar">
          <h1 className="logo">Cửa hàng Điện tử</h1>
          <ul className="nav-links">
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/todos">Giỏ hàng</Link></li>
            <li><Link to="/counter">Đếm khách</Link></li>
            <li><Link to="/about">Liên hệ</Link></li>
          </ul>
        </nav>

        {/* Routes - Routing giữa các trang */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/todos" element={<TodoList />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>© 2024 Cửa hàng Điện tử - Hotline: 1900 1234</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;

