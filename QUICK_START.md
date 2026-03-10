# Quick Start Guide

## Prerequisites
- Node.js (v14 or higher) installed
- MongoDB running locally or MongoDB Atlas account

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy the content below)
# Create a file named .env in the backend folder with:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Start MongoDB (if running locally)
# On Windows: Make sure MongoDB service is running
# On Mac/Linux: mongod

# Start the backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Using the Application

1. Open `http://localhost:3000` in your browser
2. Click "Register" to create a new student account
3. Fill in the registration form:
   - Student ID (e.g., STU001)
   - Full Name
   - Email
   - Password (minimum 6 characters)
   - Department (optional)
   - Course (optional)
4. After registration, you'll be logged in automatically
5. On the Dashboard, click "Mark Login" to record your login time
6. When leaving, click "Mark Logout" to record your logout time
7. View your attendance history and statistics

## Testing with Multiple Students

To test with multiple students (10+):

1. Register multiple student accounts with different emails
2. Each student can login/logout independently
3. Each student's attendance is tracked separately
4. All students can view their own attendance history and statistics

## Troubleshooting

### Backend Issues
- **MongoDB Connection Error**: Make sure MongoDB is running
- **Port Already in Use**: Change PORT in .env file
- **Module Not Found**: Run `npm install` again

### Frontend Issues
- **API Connection Error**: Make sure backend is running on port 5000
- **Build Errors**: Delete `node_modules` and run `npm install` again

## Production Deployment

### Backend
1. Set proper JWT_SECRET in production
2. Use MongoDB Atlas or secure MongoDB instance
3. Set up proper CORS settings
4. Use environment variables for all sensitive data

### Frontend
1. Run `npm run build`
2. Deploy the `dist` folder to a static hosting service
3. Update API endpoints if backend is on different domain
