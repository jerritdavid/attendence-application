import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { student, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="text-xl font-bold">
              Attendance System
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex space-x-4">
              <Link
                to="/dashboard"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Dashboard
              </Link>
              <Link
                to="/history"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                History
              </Link>
              <Link
                to="/stats"
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Statistics
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Welcome, {student?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
