# Attendance Management System

A full-stack attendance tracking application built with MERN stack (MongoDB, Express, React, Node.js) using React + Vite and Tailwind CSS.

## Features

- Student registration and authentication
- Login/Logout time tracking for attendance
- Real-time attendance status
- Attendance history with date filtering
- Attendance statistics and analytics
- Beautiful and responsive UI with Tailwind CSS
- JWT-based authentication
- Secure password hashing with bcrypt

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios for API calls

## Project Structure

```
.
├── backend/
│   ├── models/
│   │   ├── Student.js
│   │   └── Attendance.js
│   ├── routes/
│   │   ├── studentRoutes.js
│   │   └── attendanceRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

4. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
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

The frontend will run on `http://localhost:3000`

## API Endpoints

### Student Routes
- `POST /api/students/register` - Register a new student
- `POST /api/students/login` - Login student
- `GET /api/students/me` - Get current student profile (Protected)
- `GET /api/students/all` - Get all students (Protected)

### Attendance Routes
- `POST /api/attendance/login` - Mark login time (Protected)
- `POST /api/attendance/logout` - Mark logout time (Protected)
- `GET /api/attendance/status` - Get current attendance status (Protected)
- `GET /api/attendance/history` - Get attendance history (Protected)
- `GET /api/attendance/stats` - Get attendance statistics (Protected)

## Usage

1. **Register/Login**: Students can register with their details or login with email and password
2. **Mark Attendance**: On the dashboard, students can mark their login time
3. **Mark Logout**: Students can mark their logout time when leaving
4. **View History**: Check attendance history with date filtering
5. **View Statistics**: See attendance statistics including total days, present days, attendance percentage, etc.

## Features Explained

### Attendance Tracking
- Login time is automatically recorded when a student clicks "Mark Login"
- Logout time is recorded when a student clicks "Mark Logout"
- Duration is automatically calculated based on login and logout times
- Status is set to "partial" if duration is less than 30 minutes

### Security
- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- Protected routes require valid authentication tokens

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with hot reload
```

### Production Build
```bash
cd frontend
npm run build
```

## Environment Variables

Make sure to set up the following environment variables in the backend `.env` file:

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token signing (use a strong random string in production)

## Notes

- Make sure MongoDB is running before starting the backend server
- The application supports multiple students (10+)
- Each student can only have one login record per day
- Students must login before they can logout
- Attendance records are stored with timestamps and calculated duration

## License

This project is open source and available under the MIT License.
