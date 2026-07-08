 # 🚀 TaskFlow Pro - Advanced MERN Task Management System

TaskFlow Pro is a modern and responsive Task Management Web Application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). It helps users organize daily tasks with advanced features like task priorities, categories, due dates, status tracking, authentication, and a professional dashboard.

---

# 📌 Project Overview

TaskFlow Pro enables users to:

- Create tasks
- Update tasks
- Delete tasks
- Search tasks
- Categorize tasks
- Track task status
- Set priorities
- Assign due dates
- Manage tasks securely with JWT Authentication

---

# 🛠 Tech Stack

## Frontend

- React.js
- Redux
- React Router DOM
- Axios
- Tailwind CSS
- React Toastify

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- dotenv
- CORS

---

# ✨ Features

## Authentication

- User Signup
- User Login
- JWT Authentication
- Protected Routes
- Logout

---

## Task Management

- Create New Task
- Edit Task
- Delete Task
- View All Tasks
- Search Tasks

---

## Advanced Task Features

- Task Title
- Description
- Priority
  - High
  - Medium
  - Low

- Status
  - Pending
  - In Progress
  - Completed

- Category
  - Personal
  - Work
  - College
  - Shopping
  - Health
  - Other

- Due Date

---

## Dashboard

- Welcome Card
- Total Tasks
- Completed Tasks
- Pending Tasks
- Search Bar
- Responsive Task Cards

---

## Security

- Password Encryption
- JWT Authentication
- Route Protection
- MongoDB Validation
- Input Validation

---

# 📂 Project Structure

```
TaskFlow-Pro
│
├── backend
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── utils
│   ├── app.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── hooks
│   │   ├── layouts
│   │   ├── pages
│   │   ├── redux
│   │   ├── validations
│   │   ├── App.jsx
│   │   └── index.js
│   │
│   ├── public
│   └── package.json
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/manchurinandakumar/taskflow-pro.git
```

---

## Backend

```bash
cd backend
npm install
```

Create `.env`

```env
MONGODB_URL=Your MongoDB URL

ACCESS_TOKEN_SECRET=Your Secret Key
```

Run Backend

```bash
npm start
```

Backend runs on

```
http://localhost:5000
```

---

## Frontend

```bash
cd frontend

npm install

npm start
```

Frontend runs on

```
http://localhost:3000
```

---

# 📦 Dependencies

## Backend

- express
- mongoose
- bcryptjs
- cors
- dotenv
- jsonwebtoken

## Frontend

- react
- react-router-dom
- redux
- react-redux
- redux-thunk
- axios
- react-toastify
- tailwindcss

---

# 🔐 Environment Variables

Create `.env`

```env
MONGODB_URL=YourMongoDBConnectionString

ACCESS_TOKEN_SECRET=YourJWTSecret
```

---

# 📷 Screens

- Login Page
- Signup Page
- Dashboard
- Task Management
- Create Task
- Edit Task
- Search Tasks

---

# 📊 Database

MongoDB Collections

```
Users

Tasks
```

---

# 🚀 Future Enhancements

- Dark Mode
- Calendar View
- Task Reminder
- Notifications
- Email Reminder
- Charts & Analytics
- Export PDF
- Export Excel
- Kanban Board
- Profile Page
- Settings
- Mobile PWA Support

---

# 📚 API Endpoints

## Authentication

```
POST    /api/auth/signup

POST    /api/auth/login
```

---

## Profile

```
GET     /api/profile
```

---

## Tasks

```
GET     /api/tasks

GET     /api/tasks/:taskId

POST    /api/tasks

PUT     /api/tasks/:taskId

DELETE  /api/tasks/:taskId
```

---

# 👨‍💻 Developed By

**M. Nanda Kumar**

B.Tech Computer Science & Engineering

MERN Stack Developer

---

# 📄 License

This project is developed for educational and internship purposes.

---

# ⭐ Version

**TaskFlow Pro v2.0**

Built with ❤️ using the MERN Stack.