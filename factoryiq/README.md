# FactoryIQ - Manufacturing Excellence Portal

FactoryIQ is a modern, enterprise-level full-stack application designed to provide end-to-end visibility and collaboration across manufacturing departments.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, React Router, Zustand, Recharts, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB, JSON Web Tokens (JWT).

## Prerequisites
- Node.js (v18+)
- Local MongoDB server running on default port (`mongodb://localhost:27017`), or a MongoDB Atlas URI.

## Setup Instructions

### 1. Database Configuration
If you do not have a local MongoDB instance running, edit `backend/.env` to include your MongoDB Atlas connection string:
```
MONGODB_URI=your_mongo_cloud_uri_here
```

### 2. Backend Setup
Open a terminal in the `backend` directory:
```bash
cd backend
npm install
npm run seed  # Generates initial Admin/Internal users and mock projects
npm run dev   # Starts the server on port 5000
```

### 3. Frontend Setup
Open a separate terminal in the `frontend` directory:
```bash
cd frontend
npm install
npm run dev   # Starts the React application
```

## Usage
- Open your browser to the URL provided by Vite (usually `http://localhost:5173`).
- **Demo Accounts (Seeded Data)**:
  - Admin: `admin@factoryiq.com` / `password123`
  - Internal: `jane@factoryiq.com` / `password123`
  - Customer: `john@customer.com` / `password123`

## Features Implemented
- **JWT Authentication** and Role-Based Access Control.
- **Dark/Light Mode** tailored with custom Tailwind configurations.
- **Interactive Dashboards** with real-time charts using Recharts.
- **Modular Layouts** and generic fallback pages for uncompleted modules.
- **Global State Management** utilizing Zustand.
- Custom beautiful CSS animations and micro-interactions.
