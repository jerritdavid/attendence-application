# Frontend Application

React + Vite + Tailwind CSS attendance management frontend.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Features

- **Login/Register**: Student authentication
- **Dashboard**: Mark login/logout and view today's attendance
- **History**: View attendance history with date filtering
- **Statistics**: View attendance statistics and analytics

## Pages

- `/login` - Student login
- `/register` - Student registration
- `/dashboard` - Main dashboard (protected)
- `/history` - Attendance history (protected)
- `/stats` - Attendance statistics (protected)

## Configuration

The frontend is configured to proxy API requests to `http://localhost:5000` (backend server). This is configured in `vite.config.js`.
