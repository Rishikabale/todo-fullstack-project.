Full-Stack Todo Application (React & Node.js)

Quick Links
• Demo Video: https://drive.google.com/drive/folders/1NzFE0gw_MK-AfM7aBFgtnA_HRn6Lzlfj?usp=sharing

I followed the exact stack required for the assignment, and used a few modern tools to keep the codebase clean and efficient.

Frontend -
React (TypeScript) 
React Router — for navigation
Zustand 
React Query
React Hook Form — efficient form handling
Zod

Backend
Node.js + TypeScript
MongoDB Atlas — storing user info and todos
JWT Authentication — secure login + token-based sessions
Dedicated Error Logs Collection — every server 500 error is saved with stack + route

Todo Management

 Create new todos
 View all todos belonging to the logged-in user
 Edit/update existing todos
 Delete todos

Backend Essentials

centralized error-handling middleware
Automatic MongoDB error logging
 CORS enabled for frontend ↔ backend communication

Architecture Decisions & Assumptions

 Forgot Password 

The assignment mentioned a “Forgot Password” flow, so I implemented a simplified version:

Backend generates a short-lived (10-minute), securely hashed reset token

Instead of sending an email , the raw token is logged to the backend console which i showed in the demo

 CORS Setup

Since the frontend runs on localhost:5173 and backend on localhost:3001, I explicitly enabled cors on the backend to avoid browser blocking.

UI/UX 

I designed a clean, responsive dark-mode layout using cards for all forms and dashboard pages. This wasn’t required, but it makes the app feel modern and polished.

-> How to Run the Project Locally

This repo is a monorepo with two folders:
todo-backend and todo-frontend.

1. Clone the Repository

git clone <repo_url>
cd todo-fullstack-project

2. Backend Setup

Go to the backend folder:

cd todo-backend

Install dependencies:

npm install

Create a .env file inside todo-backend:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=my_super_secret_key_12345


Start the backend server:

npm run dev

Backend runs at:
👉 http://localhost:3001

3. Frontend Setup

Open another terminal and go to the frontend folder:

cd todo-frontend

Install dependencies:

npm install

Start the development server:

npm run dev
