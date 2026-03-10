# Backend API Documentation

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

3. Start the server:
```bash
npm run dev
```

## API Endpoints

### Authentication Required
Most endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Student Routes

#### Register Student
- **POST** `/api/students/register`
- **Body:**
```json
{
  "studentId": "STU001",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "department": "Computer Science",
  "course": "B.Tech"
}
```

#### Login Student
- **POST** `/api/students/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current Student Profile
- **GET** `/api/students/me`
- **Auth:** Required

#### Get All Students
- **GET** `/api/students/all`
- **Auth:** Required

### Attendance Routes

#### Mark Login
- **POST** `/api/attendance/login`
- **Auth:** Required
- Records the login time for the current day

#### Mark Logout
- **POST** `/api/attendance/logout`
- **Auth:** Required
- Records the logout time and calculates duration

#### Get Attendance Status
- **GET** `/api/attendance/status`
- **Auth:** Required
- Returns today's attendance status

#### Get Attendance History
- **GET** `/api/attendance/history?startDate=2024-01-01&endDate=2024-01-31&limit=30`
- **Auth:** Required
- Query Parameters:
  - `startDate` (optional): Start date filter
  - `endDate` (optional): End date filter
  - `limit` (optional): Number of records (default: 30)

#### Get Attendance Statistics
- **GET** `/api/attendance/stats?startDate=2024-01-01&endDate=2024-01-31`
- **Auth:** Required
- Returns statistics including:
  - Total days
  - Present days
  - Partial days
  - Absent days
  - Total hours
  - Attendance percentage
