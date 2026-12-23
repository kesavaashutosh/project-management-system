# Project Management Platform

A full-stack project management application that helps users organize projects, manage tasks, and coordinate team members through a centralized dashboard.

## Live Demo

- **Frontend:** https://taskflow-olive-six.vercel.app
- **Backend API:** https://taskflow-backend-production-8e6e66fc.up.railway.app

## Features

- User registration and login authentication
- Password hashing and JWT-based authorization
- Project creation, updating, viewing, and deletion
- Task management with status tracking
- Team member management
- Dashboard with project and task statistics
- MySQL database for persistent data storage
- Responsive user interface

## Technology Stack

**Frontend**
- React.js
- JavaScript
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcrypt

**Database**
- MySQL

**Deployment**
- Vercel
- Railway

## Project Structure

```text
project-management-system/
├── backend/
│   ├── authRoutes.js
│   ├── authMiddleware.js
│   ├── projectRoutes.js
│   ├── taskRoutes.js
│   ├── teamRoutes.js
│   ├── db.js
│   ├── app.js
│   └── server.js
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/kesavaashutosh/project-management-system.git
cd project-management-system
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend directory and configure your database credentials and JWT secret.

### 5. Start the backend

```bash
npm start
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

## Author

Developed as a full-stack web development project.