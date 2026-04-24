import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Calendar, 
  FileText, 
  FlaskConical,
  CreditCard, 
  Bed,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  // All navigation items with role-based visibility
  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['admin', 'doctor', 'receptionist'] },
    { path: '/doctors', icon: Stethoscope, label: 'Doctors', roles: ['admin'] },
    { path: '/patients', icon: Users, label: 'Patients', roles: ['admin', 'doctor', 'receptionist'] },
    { path: '/appointments', icon: Calendar, label: 'Appointments', roles: ['admin', 'doctor', 'receptionist'] },
    { path: '/prescriptions', icon: FileText, label: 'Prescriptions', roles: ['admin', 'doctor'] },
    { path: '/lab-tests', icon: FlaskConical, label: 'Lab Tests', roles: ['admin'] },
    { path: '/billing', icon: CreditCard, label: 'Billing', roles: ['admin', 'receptionist'] },
    { path: '/rooms', icon: Bed, label: 'Rooms', roles: ['admin'] },
    { path: '/reports', icon: BarChart3, label: 'Reports', roles: ['admin'] },
    { path: '/settings', icon: Settings, label: 'Settings', roles: ['admin'] },
  ];

  // Filter items based on user role
  const visibleItems = navItems.filter(item => 
    item.roles.includes(user?.role || 'receptionist')
  );

  return (
    <aside 
      className={`bg-white border-r border-gray-200 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏥</span>
            <span className="font-bold text-gray-800">ClinicCare</span>
          </div>
        )}
        {collapsed && (
          <div className="w-full flex justify-center">
            <span className="text-2xl">🏥</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-lg hover:bg-gray-100"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="p-4 space-y-1">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
              ${isActive 
                ? 'bg-primary-50 text-primary-600' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }
              ${collapsed ? 'justify-center' : ''}
            `}
            title={collapsed ? item.label : ''}
          >
            <item.icon className="w-5 h-5" />
            {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User Info Footer (when collapsed) */}
      {collapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
            <span className="text-sm font-bold text-primary-600">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;