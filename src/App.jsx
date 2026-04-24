import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import PublicRoute from './components/common/PublicRoute'; 
import { Toaster } from 'react-hot-toast';

// Auth Pages
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Profile from './components/auth/Profile';

// Main Pages
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import Appointments from './pages/Appointments';
import Prescriptions from './pages/Prescriptions';
import LabTests from './pages/LabTests';
import Billing from './pages/Billing';
import Rooms from './pages/Rooms';
import Reports from './pages/Reports';
import Settings from './pages/Settings'; 
import NotificationBell from './components/common/NotificationBell';
import Layout from './components/layout/Layout';

function App() {
   
  return (
    <>    <Toaster position="top-right" />
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />

          {/* Protected Routes with Layout */}
          <Route path="/" element={
            <PrivateRoute>
            
                <Dashboard />
             
            </PrivateRoute>
          } />
          <Route path="/dashboard" element={
            <PrivateRoute>
             
                <Dashboard />
             
            </PrivateRoute>
          } />
          <Route path="/profile" element={
            <PrivateRoute>
              
                <Profile />
              
            </PrivateRoute>
          } />
          <Route path="/patients" element={
            <PrivateRoute>
              
               
               <Layout>
              <Patients />
              </Layout>
            </PrivateRoute>
          } />
          <Route path="/doctors" element={
            <PrivateRoute allowedRoles={['admin']}>
              
                <Doctors />
           
            </PrivateRoute>
          } />
          <Route path="/appointments" element={
            <PrivateRoute>
                <Layout>
                <Appointments />
              </Layout>
            </PrivateRoute>
          } />
          <Route path="/prescriptions" element={
            <PrivateRoute allowedRoles={['admin', 'doctor']}>
               <Layout>
                <Prescriptions />
              </Layout>
            </PrivateRoute>
          } />
          <Route path="/lab-tests" element={
            <PrivateRoute allowedRoles={['admin']}>
              
                <LabTests />
              
            </PrivateRoute>
          } />
          <Route path="/billing" element={
            <PrivateRoute allowedRoles={['admin', 'receptionist']}>
              
                <Billing />
              
            </PrivateRoute>
          } />
          <Route path="/rooms" element={
            <PrivateRoute allowedRoles={['admin']}>
              
                <Rooms />
              
            </PrivateRoute>
          } />
          <Route path="/reports" element={
            <PrivateRoute allowedRoles={['admin']}>
              
                <Reports />
              
            </PrivateRoute>
          } />
          {/* <Route path="/settings" element={
  <PrivateRoute allowedRoles={['admin']}>
   
      <Settings userRole={user?.role} />
    
  </PrivateRoute>
} /> */}
<Route path="/settings" element={
  <PrivateRoute>
    
      <Settings   />
    
  </PrivateRoute>
} />
            <Route path="/notifications" element={
        <PrivateRoute>
          <Layout>
            <NotificationBell />
          </Layout>
        </PrivateRoute>
      } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
    </>
  );
}

export default App;