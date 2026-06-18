import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, FileText, Clock, CheckCircle, AlertCircle, ArrowRight, Phone, MapPin, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { dashboardService } from '../../services/dashboardService';
import { appointmentService } from '../../services/appointmentService';
import { prescriptionService } from '../../services/prescriptionService';

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [pendingPrescriptions, setPendingPrescriptions] = useState([]);
  const [stats, setStats] = useState({
    todayCount: 0,
    completedToday: 0,
    pendingPrescriptions: 0,
    nextAppointment: null,
  });

  useEffect(() => {
    fetchDoctorData();
  }, []);

  const fetchDoctorData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchTodayAppointments(),
        fetchPendingPrescriptions(),
      ]);
    } catch (error) { toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchTodayAppointments = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await appointmentService.getAppointments({
        startDate: today,
        endDate: today,
        limit: 10,
      });
      if (response.success) {
        const appointments = response.data || [];
        setTodayAppointments(appointments);
        setStats(prev => ({
          ...prev,
          todayCount: appointments.length,
          completedToday: appointments.filter(a => a.status === 'completed').length,
          nextAppointment: appointments.find(a => a.status === 'pending') || null,
        }));
      }
    } catch (error) { }
  };

  const fetchPendingPrescriptions = async () => {
    try {
      const response = await prescriptionService.getPrescriptions({
        limit: 5,
      });
      if (response.success) {
        const pending = (response.data || []).filter(p => p.status !== 'dispensed');
        setPendingPrescriptions(pending);
        setStats(prev => ({
          ...prev,
          pendingPrescriptions: pending.length,
        }));
      }
    } catch (error) { }
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    return new Date(`2000-01-01 ${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700',
      confirmed: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const navigateTo = (path) => {
    navigate(path);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Doctor Dashboard</h1>
            <p className="text-blue-100 mt-1">Your appointments and pending tasks for today</p>
          </div>
          <button 
            onClick={() => fetchDoctorData()}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Today's Appointments</p>
              <p className="text-2xl font-bold">{stats.todayCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Completed</p>
              <p className="text-2xl font-bold">{stats.completedToday}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending Rx</p>
              <p className="text-2xl font-bold">{stats.pendingPrescriptions}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Next Apt</p>
              <p className="text-lg font-bold">
                {stats.nextAppointment 
                  ? formatTime(stats.nextAppointment.time)
                  : 'None'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Appointments */}
      <div className="bg-white rounded-xl shadow-sm border p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Today's Appointments</h3>
          <button 
            onClick={() => navigateTo('/appointments')}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-3">
          {todayAppointments.length > 0 ? (
            todayAppointments.map((apt) => (
              <div 
                key={apt._id} 
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-semibold text-gray-800">{apt.patientId?.name || 'Unknown'}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(apt.status)}`}>
                        {apt.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatTime(apt.time)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        <span>{apt.patientId?.phone || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Type: {apt.type || 'Consultation'}</span>
                      </div>
                      <button
                        onClick={() => navigate(`/appointments/${apt._id}`)}
                        className="text-primary-600 hover:underline text-sm"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">
              <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No appointments scheduled for today</p>
            </div>
          )}
        </div>
      </div>

      {/* Pending Prescriptions */}
      <div className="bg-white rounded-xl shadow-sm border p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Pending Prescriptions</h3>
          <button 
            onClick={() => navigateTo('/prescriptions')}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-3">
          {pendingPrescriptions.length > 0 ? (
            pendingPrescriptions.map((rx) => (
              <div 
                key={rx._id} 
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-gray-800">{rx.patientId?.name || 'Unknown'}</p>
                    <p className="text-sm text-gray-600">Diagnosis: {rx.diagnosis || 'N/A'}</p>
                  </div>
                  <button
                    onClick={() => navigate(`/prescriptions/${rx._id}`)}
                    className="text-sm bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700 transition-colors"
                  >
                    Edit
                  </button>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-500">
                    {(rx.medicines || []).length} medicines
                  </span>
                  {rx.followUpDate && (
                    <span className="text-blue-600">
                      Follow-up: {new Date(rx.followUpDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">
              <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No pending prescriptions</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => navigateTo('/appointments')}
          className="bg-white border rounded-xl p-4 hover:shadow-md transition-shadow text-left"
        >
          <Calendar className="w-8 h-8 text-blue-600 mb-2" />
          <p className="font-semibold text-gray-800">Manage Appointments</p>
          <p className="text-sm text-gray-500 mt-1">View and manage all appointments</p>
        </button>
        <button
          onClick={() => navigateTo('/prescriptions')}
          className="bg-white border rounded-xl p-4 hover:shadow-md transition-shadow text-left"
        >
          <FileText className="w-8 h-8 text-purple-600 mb-2" />
          <p className="font-semibold text-gray-800">Write Prescription</p>
          <p className="text-sm text-gray-500 mt-1">Create new prescription</p>
        </button>
        <button
          onClick={() => navigateTo('/patients')}
          className="bg-white border rounded-xl p-4 hover:shadow-md transition-shadow text-left"
        >
          <AlertCircle className="w-8 h-8 text-orange-600 mb-2" />
          <p className="font-semibold text-gray-800">Patient Records</p>
          <p className="text-sm text-gray-500 mt-1">View patient information</p>
        </button>
      </div>
    </div>
  );
};

export default DoctorDashboard;
