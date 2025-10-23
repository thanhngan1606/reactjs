# React Basic App - Ứng dụng ReactJS Cơ bản

Một ứng dụng ReactJS đơn giản để demo các tính năng cơ bản của React bao gồm: JSX, Components, State, Props, Hooks, Routing và Styling.

## 🚀 Tính năng

### 1. **JSX (JavaScript XML)**
- Cú pháp XML trong JavaScript
- Render các elements động
- Sử dụng expressions và logic trong JSX

### 2. **Components**
- Functional Components
- Component composition
- Tái sử dụng components

### 3. **State & Props**
- Quản lý state với useState
- Truyền dữ liệu qua Props
- Lifting state up

### 4. **Hooks**
- **useState**: Quản lý state trong functional components
- **useEffect**: Side effects và lifecycle methods
- Cleanup functions

### 5. **Routing**
- React Router DOM
- Điều hướng giữa các trang
- Navigation bar với links

### 6. **Styling**
- CSS3 styling
- Responsive design
- Animations và transitions
- Gradient backgrounds

## 📁 Cấu trúc dự án

```
reactjs/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── About.js       # Trang giới thiệu
│   │   ├── Counter.js     # Counter với auto-increment
│   │   ├── Home.js        # Trang chủ
│   │   ├── TodoItem.js    # Todo item component
│   │   ├── TodoList.js    # Todo list với CRUD
│   │   └── WelcomeCard.js # Welcome card component
│   ├── styles/
│   │   └── App.css        # Styles cho toàn bộ app
│   ├── App.js             # Main app với routing
│   └── index.js           # Entry point
├── package.json           # Dependencies
├── webpack.config.js      # Webpack configuration
└── README.md              # Documentation

```

## 🛠️ Cài đặt

### Yêu cầu
- Node.js (v14 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. **Clone hoặc tải dự án về**

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Chạy ứng dụng**
```bash
npm start
```

4. **Mở trình duyệt**
   - Ứng dụng sẽ tự động mở tại `http://localhost:3000`
   - Nếu không tự động mở, hãy truy cập URL trên

5. **Build production**
```bash
npm run build
```
   - Output sẽ được tạo trong thư mục `dist/`

## 📚 Các trang trong ứng dụng

### 1. Trang chủ (Home)
- Giới thiệu các tính năng
- Demo JSX rendering với map()
- Sử dụng Props để truyền dữ liệu

### 2. Todo List
- Thêm, xóa, đánh dấu hoàn thành công việc
- Filter: Tất cả, Chưa hoàn thành, Đã hoàn thành
- Demo useState và useEffect hooks
- Quản lý state phức tạp

### 3. Counter
- Tăng/giảm số đếm
- Thay đổi bước nhảy
- Auto-increment với useEffect
- Cleanup function demo

### 4. Giới thiệu (About)
- Thông tin về ứng dụng
- Conditional rendering
- Toggle content với state

## 💡 Kiến thức React được demo

### JSX
```jsx
// Render elements
const element = <h1>Hello World</h1>;

// Expressions trong JSX
const name = "React";
const greeting = <h1>Hello, {name}!</h1>;

// Map array thành elements
{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

### Components & Props
```jsx
// Component với Props
function WelcomeCard({ title, subtitle }) {
  return (
    <div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

// Sử dụng component
<WelcomeCard title="Welcome" subtitle="To React" />
```

### State với useState
```jsx
const [count, setCount] = useState(0);
const [todos, setTodos] = useState([]);

// Update state
setCount(count + 1);
setTodos([...todos, newTodo]);
```

### Effects với useEffect
```jsx
// Chạy sau mỗi render
useEffect(() => {
  console.log('Component rendered');
});

// Chạy khi dependency thay đổi
useEffect(() => {
  console.log('Count changed:', count);
}, [count]);

// Cleanup function
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  return () => clearInterval(timer);
}, []);
```

### Routing
```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

<Router>
  <nav>
    <Link to="/">Home</Link>
    <Link to="/todos">Todos</Link>
  </nav>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/todos" element={<TodoList />} />
  </Routes>
</Router>
```

## 🎨 Styling

- CSS3 với variables và animations
- Flexbox và Grid layout
- Responsive design cho mobile
- Gradient backgrounds
- Smooth transitions

## 📖 Học thêm

### React Documentation
- [React Official Docs](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)
- [React Router](https://reactrouter.com/)

### Khái niệm quan trọng
- **Virtual DOM**: React sử dụng Virtual DOM để tối ưu performance
- **One-way Data Flow**: Dữ liệu chỉ đi từ parent đến child
- **Component Lifecycle**: Các giai đoạn của component
- **Hooks Rules**: Chỉ gọi hooks ở top level của component

## 🔧 Công nghệ sử dụng

- **React** 18.2.0 - UI Library
- **React Router DOM** 6.20.0 - Routing
- **Webpack** 5 - Module bundler
- **Babel** - JavaScript compiler
- **CSS3** - Styling

## 📝 Notes

- Đây là ứng dụng demo cho mục đích học tập
- Code được comment chi tiết bằng tiếng Việt
- Mỗi component demo một tính năng cụ thể
- Responsive design cho mọi thiết bị

## 🤝 Đóng góp

Ứng dụng này được tạo ra cho mục đích học tập. Bạn có thể:
- Fork và customize theo ý muốn
- Thêm các tính năng mới
- Cải thiện UI/UX
- Refactor code

## 📄 License

MIT License - Tự do sử dụng cho mục đích học tập và thương mại.

---

**Happy Coding! 🚀**

