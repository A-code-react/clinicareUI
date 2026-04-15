import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import Doctors from './pages/Doctors';
import Prescriptions from './pages/Prescriptions';
import LabTests from './pages/LabTests';
import Billing from './pages/Billing';
import Rooms from './pages/Rooms';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';

function App() {
  // In real app, get this from auth context
  const userRole = 'admin'; // 'admin', 'doctor', 'receptionist'

  return (
    <BrowserRouter>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { background: '#363636', color: '#fff', borderRadius: '8px' }
        }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard userRole={userRole} />} />
        <Route path="/patients" element={<Patients userRole={userRole} />} />
        <Route path="/appointments" element={<Appointments userRole={userRole} />} />
        <Route path="/doctors" element={<Doctors userRole={userRole} />} />
        <Route path="/prescriptions" element={<Prescriptions userRole={userRole} />} />
        <Route path="/lab-tests" element={<LabTests userRole={userRole} />} />
        <Route path="/billing" element={<Billing userRole={userRole} />} />
        <Route path="/rooms" element={<Rooms userRole={userRole} />} />
        <Route path="/reports" element={<Reports userRole={userRole} />} />
        <Route path="/settings" element={<Settings userRole={userRole} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
