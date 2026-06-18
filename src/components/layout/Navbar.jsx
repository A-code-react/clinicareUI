import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LogOut, 
  User, 
  Settings, 
  Bell,
  Menu,
  ChevronDown,
  X
} from 'lucide-react';
import { useState } from 'react';
import GlobalSearch from '../common/GlobalSearch';
import NotificationBell from '../common/NotificationBell';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const profileMenuItems = [
    { path: '/profile', icon: User, label: 'My Profile' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 shadow-sm">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          {/* Left side - Logo (mobile) */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Logo - Desktop */}
          <div className="hidden lg:flex items-center">
            <Link to="/dashboard" className="flex items-center gap-2">
              <span className="text-2xl">🏥</span>
              <span className="font-bold text-gray-800 text-lg">ClinicCare</span>
            </Link>
          </div>

          {/* Center - Global Search */}
          <div className="flex-1 flex justify-center lg:justify-end lg:max-w-md lg:mr-4">
            <GlobalSearch />
          </div>

          {/* Right side - Notifications & Profile */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Notifications */}
            <NotificationBell />

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center shadow-sm">
                  <span className="text-sm font-bold text-white">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-700 hidden sm:block">
                  {user?.name?.split(' ')[0]}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
              </button>

              {showProfileMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowProfileMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border py-1 z-50 overflow-hidden">
                    {/* User Info Header */}
                    <div className="px-4 py-3 bg-gradient-to-r from-primary-50 to-indigo-50 border-b">
                      <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{user?.email}</p>
                      <p className="text-xs text-primary-600 capitalize mt-1 font-medium">
                        {user?.role}
                      </p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                      {profileMenuItems.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <item.icon className="w-4 h-4 text-gray-400" />
                          {item.label}
                        </Link>
                      ))}
                    </div>

                    <div className="border-t my-1"></div>
                    
                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Add spacer div to prevent content from hiding under fixed navbar */}
      <div className="h-16"></div>

      {/* Mobile Sidebar Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-64 bg-white shadow-xl z-50 p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl font-bold text-primary-600">ClinicCare</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Add mobile navigation items here */}
            <div className="space-y-2">
              <Link to="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Dashboard</Link>
              <Link to="/patients" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Patients</Link>
              <Link to="/appointments" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Appointments</Link>
              <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Profile</Link>
              <Link to="/settings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Settings</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;