import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { student } = useAuth();
  const navigate = useNavigate();
  const [attendanceStatus, setAttendanceStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchAttendanceStatus();
  }, []);

  const fetchAttendanceStatus = async () => {
    try {
      const response = await axios.get('/api/attendance/status');
      setAttendanceStatus(response.data);
    } catch (error) {
      console.error('Error fetching attendance status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setActionLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const response = await axios.post('/api/attendance/login');
      setMessage({ type: 'success', text: response.data.message });
      await fetchAttendanceStatus();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to mark login',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogout = async () => {
    setActionLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const response = await axios.post('/api/attendance/logout');
      setMessage({ type: 'success', text: response.data.message });
      await fetchAttendanceStatus();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to mark logout',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back, {student?.name}! Manage your attendance here.
          </p>
        </div>

        {message.text && (
          <div
            className={`mb-6 p-4 rounded-md ${
              message.type === 'success'
                ? 'bg-green-100 border border-green-400 text-green-700'
                : 'bg-red-100 border border-red-400 text-red-700'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Attendance Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Today's Attendance</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="text-lg font-medium">
                  {attendanceStatus?.attendance?.date
                    ? formatDate(attendanceStatus.attendance.date)
                    : formatDate(new Date())}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Login Time</p>
                <p className="text-lg font-medium">
                  {attendanceStatus?.attendance?.loginTime
                    ? formatTime(attendanceStatus.attendance.loginTime)
                    : 'Not logged in'}
                </p>
              </div>
              {attendanceStatus?.attendance?.logoutTime && (
                <div>
                  <p className="text-sm text-gray-600">Logout Time</p>
                  <p className="text-lg font-medium">
                    {formatTime(attendanceStatus.attendance.logoutTime)}
                  </p>
                </div>
              )}
              {attendanceStatus?.attendance?.duration > 0 && (
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="text-lg font-medium">
                    {Math.floor(attendanceStatus.attendance.duration / 60)}h{' '}
                    {attendanceStatus.attendance.duration % 60}m
                  </p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    attendanceStatus?.isLoggedIn
                      ? 'bg-green-100 text-green-800'
                      : attendanceStatus?.attendance
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {attendanceStatus?.isLoggedIn
                    ? 'Currently Logged In'
                    : attendanceStatus?.attendance
                    ? 'Logged Out'
                    : 'Not Logged In'}
                </span>
              </div>
            </div>
          </div>

          {/* Actions Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Actions</h2>
            <div className="space-y-4">
              {!attendanceStatus?.isLoggedIn && !attendanceStatus?.attendance && (
                <button
                  onClick={handleLogin}
                  disabled={actionLoading}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md transition duration-150 disabled:opacity-50"
                >
                  {actionLoading ? 'Processing...' : 'Mark Login'}
                </button>
              )}
              {attendanceStatus?.isLoggedIn && (
                <button
                  onClick={handleLogout}
                  disabled={actionLoading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-md transition duration-150 disabled:opacity-50"
                >
                  {actionLoading ? 'Processing...' : 'Mark Logout'}
                </button>
              )}
              <button
                onClick={() => navigate('/history')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition duration-150"
              >
                View Attendance History
              </button>
              <button
                onClick={() => navigate('/stats')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-md transition duration-150"
              >
                View Statistics
              </button>
            </div>
          </div>
        </div>

        {/* Student Info Card */}
        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Student Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Student ID</p>
              <p className="text-lg font-medium">{student?.studentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="text-lg font-medium">{student?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-lg font-medium">{student?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Department</p>
              <p className="text-lg font-medium">{student?.department || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Course</p>
              <p className="text-lg font-medium">{student?.course || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
