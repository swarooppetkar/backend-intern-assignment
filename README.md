# Backend Developer Assignment

This project contains a Backend API and a Frontend UI for the assignment.

## Prerequisites
- Node.js (v18 or higher)
- npm

## Project Structure
- `backend/`: Node.js + Express + Prisma (SQLite)
- `frontend/`: React + Vite

## Setup Instructions

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the database:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:3000`.
   Swagger Docs available at `http://localhost:3000/api-docs`.

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (or similar).

## Features
- **Authentication**: User registration and login with JWT.
- **RBAC**: Users can manage their own tasks. Admins can manage all tasks (implemented in backend logic).
- **Tasks**: Create, Read, Update, Delete tasks.
- **Docs**: Swagger UI for API documentation.

## Scalability Note
- **Microservices**: The current monolithic structure can be broken down into `Auth Service` and `Task Service`.
- **Database**: Switch from SQLite to PostgreSQL for production. Use connection pooling.
- **Caching**: Implement Redis for caching frequently accessed data (e.g., user sessions, task lists).
- **Load Balancing**: Use Nginx or cloud load balancers to distribute traffic across multiple instances of the backend.
