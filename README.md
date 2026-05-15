# Team Task Manager

A modern full-stack task management platform built for teams to collaborate, manage projects, assign tasks, and track work progress efficiently.

The application is designed with a clean and scalable architecture using React, Node.js, Express, and MongoDB.

---

# Features

- User Authentication (JWT Based)
- Project Creation & Management
- Role-Based Access Control
- Invite Members via Email
- Task Assignment & Tracking
- Dashboard Analytics
- Task Priority & Status Management
- Responsive UI
- Protected Routes
- RESTful API Architecture

---

# Tech Stack

## Frontend
- React.js
- Vite
- Axios
- Context API
- CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Deployment
- DigitalOcean
- MongoDB Atlas

---

# Project Structure

```bash
project-root/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── package.json
│   └── index.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Prerequisites

Before starting the project, make sure the following tools are installed:

- Node.js (v18 or above)
- npm
- MongoDB Atlas or Local MongoDB
- Git

---

# Backend Setup

## Step 1: Navigate to Backend Folder

```bash
cd backend
```

---

## Step 2: Install Dependencies

```bash
npm install
```

---

## Step 3: Create Environment Variables

Create a `.env` file inside the `backend` folder.

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
PORT=5000
```

---

## Step 4: Start Backend Server

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

Backend Server Runs On:

```bash
http://localhost:5000
```

Health Check Endpoint:

```bash
http://localhost:5000/api/health
```

---

# Frontend Setup

## Step 1: Navigate to Frontend Folder

```bash
cd frontend
```

---

## Step 2: Install Dependencies

```bash
npm install
```

---

## Step 3: Create Frontend Environment Variables

Create a `.env` file inside the `frontend` folder.

Example:

```env
VITE_API_TARGET=http://localhost:5000
VITE_API_URL=http://localhost:5000/api
```

---

## Step 4: Start Frontend Server

```bash
npm run dev
```

Frontend Runs On:

```bash
http://localhost:5173
```

---

# Environment Variables

## Backend Variables

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT secret key |
| `PORT` | Backend server port |

---

## Frontend Variables

| Variable | Description |
|---|---|
| `VITE_API_TARGET` | Backend URL for development |
| `VITE_API_URL` | Backend API URL for production |
| `API_TARGET` | API target used by server.js |
| `PORT` | Frontend production port |

---

# Authentication

Authentication is handled using JWT tokens.

After successful login/signup:
- Backend generates JWT token
- Token is stored in browser storage
- Protected routes verify token using middleware

Authorization Header:

```http
Authorization: Bearer <token>
```

---

# API Reference

Base URL:

```bash
/api
```

---

# Authentication APIs

## Register User

### Endpoint

```http
POST /auth/signup
```

### Request Body

```json
{
  "firstName": "Rahul",
  "lastName": "Kumar",
  "email": "rahul@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "success": true,
  "token": "jwt_token"
}
```

---

## Login User

### Endpoint

```http
POST /auth/login
```

### Request Body

```json
{
  "email": "rahul@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "success": true,
  "token": "jwt_token"
}
```

---

## Get Current User

### Endpoint

```http
GET /auth/profile
```

### Headers

```http
Authorization: Bearer <token>
```

---

# Project APIs

## Get All Projects

### Endpoint

```http
GET /projects
```

---

## Create Project

### Endpoint

```http
POST /projects
```

### Request Body

```json
{
  "name": "Task Manager",
  "description": "Manage team tasks"
}
```

---

## Get Single Project

### Endpoint

```http
GET /projects/:id
```

---

## Update Project

### Endpoint

```http
PUT /projects/:id
```

---

## Delete Project

### Endpoint

```http
DELETE /projects/:id
```

---

## Add Member to Project

### Endpoint

```http
POST /projects/:id/members
```

### Request Body

```json
{
  "email": "member@gmail.com"
}
```

---

## Remove Member From Project

### Endpoint

```http
DELETE /projects/:id/members/:userId
```

---

# Task APIs

## Get Dashboard Statistics

### Endpoint

```http
GET /projects/stats/overview
```

---

## Get Project Tasks

### Endpoint

```http
GET /projects/:id/tasks
```

---

## Create Task

### Endpoint

```http
POST /projects/:id/tasks
```

### Request Body

```json
{
  "title": "Design Dashboard",
  "description": "Create analytics section",
  "priority": "high",
  "status": "todo",
  "assignedTo": "userId",
  "dueDate": "2026-05-20"
}
```

---

## Update Task

### Endpoint

```http
PUT /projects/tasks/:taskId
```

---

## Delete Task

### Endpoint

```http
DELETE /projects/tasks/:taskId
```

---

# Task Status Values

```bash
todo
in_progress
completed
```

---

# Task Priority Values

```bash
low
medium
high
```

---

# Available Scripts

# Backend Scripts

## Run Development Server

```bash
npm run dev
```

---

## Run Production Server

```bash
npm start
```

---

# Frontend Scripts

## Run Development Server

```bash
npm run dev
```

---

## Build Production Files

```bash
npm run build
```

---

## Serve Production Build

```bash
npm start
```

---

## Run ESLint

```bash
npm run lint
```

---

# Deployment

# Backend Deployment

Deploy the `backend` folder on:
- DigitalOcean

Required Environment Variables:

```env
MONGO_URI=
JWT_SECRET=
PORT=
```

Important Notes:
- Add frontend URL in CORS configuration
- Whitelist deployment IP in MongoDB Atlas
- Use HTTPS in production

---

# Frontend Deployment

Build frontend:

```bash
npm run build
```

Production Environment Variable:

```env
VITE_API_URL=https://your-backend-domain.com/api
```

Deploy frontend on:
- DigitalOcean

---

# Live Project

## Backend API

https://taskbackend-oiuia.ondigitalocean.app

---

## Frontend Application

https://taskfrontend-lamqk.ondigitalocean.app

---

# Common Errors & Fixes

## MongoDB Connection Error

- Check `MONGO_URI`
- Verify MongoDB Atlas credentials
- Check Network Access settings

---

## CORS Error

- Add frontend domain in backend CORS configuration

---

## API 404 Error

- Ensure API URL includes `/api`
- Verify backend server is running

---

## Unauthorized Error

- Verify JWT token
- Check token expiration

---

## Members Cannot Create Tasks

This is intentional behavior.
Only Project Admins can create and manage tasks.

---

# Future Improvements

- Real-Time Notifications
- WebSocket Integration
- Team Chat
- Email Notifications
- File Uploads
- Activity Logs
- Dark Mode
- Task Comments

---

# License

This project is licensed under the MIT License.