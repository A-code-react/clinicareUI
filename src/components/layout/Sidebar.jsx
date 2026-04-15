import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserCircle, 
  Calendar, 
  FileText, 
  FlaskConical, 
  CreditCard, 
  Bed, 
  BarChart3, 
  Settings,
  X,
  Stethoscope
} from 'lucide-react';

const getMenuItems = (role) => {
  const menuItems = {
    admin: [
      { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { path: '/doctors', icon: Stethoscope, label: 'Doctors' },
      { path: '/patients', icon: Users, label: 'Patients' },
      { path: '/appointments', icon: Calendar, label: 'Appointments' },
      { path: '/prescriptions', icon: FileText, label: 'Prescriptions' },
      { path: '/lab-tests', icon: FlaskConical, label: 'Lab Tests' },
      { path: '/billing', icon: CreditCard, label: 'Billing' },
      { path: '/rooms', icon: Bed, label: 'Rooms' },
      { path: '/reports', icon: BarChart3, label: 'Reports' },
      { path: '/settings', icon: Settings, label: 'Settings' },
    ],
    doctor: [
      { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { path: '/patients', icon: Users, label: 'Patients' },
      { path: '/appointments', icon: Calendar, label: 'Appointments' },
      { path: '/prescriptions', icon: FileText, label: 'Prescriptions' },
    ],
    receptionist: [
      { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { path: '/patients', icon: Users, label: 'Patients' },
      { path: '/appointments', icon: Calendar, label: 'Appointments' },
      { path: '/billing', icon: CreditCard, label: 'Billing' },
    ],
  };
  return menuItems[role] || menuItems.receptionist;
};

const Sidebar = ({ userRole, sidebarOpen, setSidebarOpen }) => {
  const menuItems = getMenuItems(userRole);

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-800">Clinic<span className="text-primary-600">Care</span></span>
          </div>
          <button 
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-primary-50 text-primary-600' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;