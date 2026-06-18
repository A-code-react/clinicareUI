import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Calendar, DollarSign, Clock, AlertCircle, ArrowRight, Phone, Mail, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { dashboardService } from '../../services/dashboardService';
import { patientService } from '../../services/patientService';
import { billingService } from '../../services/billingService';
import { appointmentService } from '../../services/appointmentService';

const ReceptionistDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [recentPatients, setRecentPatients] = useState([]);
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [pendingPayments, setPendingPayments] = useState([]);
  const [stats, setStats] = useState({
    newPatients: 0,
    todayAppointments: 0,
    pendingPayments: 0,
    pendingAmount: 0,
  });

  useEffect(() => {
    fetchReceptionistData();
  }, []);

  const fetchReceptionistData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchRecentPatients(),
        fetchTodayAppointments(),
        fetchPendingPayments(),
      ]);
    } catch (error) { toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentPatients = async () => {
    try {
      const response = await patientService.getPatients({
        limit: 10,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      });
      if (response.success) {
        const patients = response.data || [];
        setRecentPatients(patients.slice(0, 5));
        setStats(prev => ({
          ...prev,
          newPatients: patients.filter(p => {
            const createdDate = new Date(p.createdAt);
            const today = new Date();
            return createdDate.toDateString() === today.toDateString();
          }).length,
        }));
      }
    } catch (error) { }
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
          todayAppointments: appointments.length,
        }));
      }
    } catch (error) { }
  };

  const fetchPendingPayments = async () => {
    try {
      const response = await billingService.getInvoices({
        status: 'pending',
        limit: 10,
      });
      if (response.success) {
        const invoices = response.data || [];
        setPendingPayments(invoices);
        const totalAmount = invoices.reduce((sum, inv) => sum + (inv.total || 0), 0);
        setStats(prev => ({
          ...prev,
          pendingPayments: invoices.length,
          pendingAmount: totalAmount,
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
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
      <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-xl p-6 text-white">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Receptionist Dashboard</h1>
            <p className="text-green-100 mt-1">Patient registrations, appointments, and payments</p>
          </div>
          <button 
            onClick={() => fetchReceptionistData()}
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
            <div className="p-3 bg-green-100 rounded-lg">
              <UserPlus className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">New Patients Today</p>
              <p className="text-2xl font-bold">{stats.newPatients}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Today's Appointments</p>
              <p className="text-2xl font-bold">{stats.todayAppointments}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending Payments</p>
              <p className="text-2xl font-bold">{stats.pendingPayments}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-lg">
              <DollarSign className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Amount Due</p>
              <p className="text-lg font-bold">₹{stats.pendingAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* New Patient Registrations */}
        <div className="bg-white rounded-xl shadow-sm border p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Recent Patient Registrations</h3>
            <button 
              onClick={() => navigateTo('/patients')}
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentPatients.length > 0 ? (
              recentPatients.map((patient) => (
                <div 
                  key={patient._id} 
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 font-semibold text-xs">
                            {patient.name?.charAt(0) || 'P'}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{patient.name}</p>
                          <p className="text-xs text-gray-500">
                            Registered {formatDate(patient.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          <span>{patient.phone || 'N/A'}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          <span className="truncate">{patient.email || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/patients/${patient._id}`)}
                      className="text-primary-600 hover:underline text-sm ml-2"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-400">
                <UserPlus className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No recent patient registrations</p>
              </div>
            )}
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
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-gray-800">{apt.patientId?.name || 'Unknown'}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">Dr. {apt.doctorId?.name || 'Unknown'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatTime(apt.time)}</span>
                    </div>
                    <span>Type: {apt.type || 'Consultation'}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-400">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No appointments for today</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pending Payments */}
      <div className="bg-white rounded-xl shadow-sm border p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Pending Payments</h3>
            <p className="text-sm text-gray-500 mt-1">
              {stats.pendingPayments} invoices pending | Total: ₹{stats.pendingAmount.toLocaleString()}
            </p>
          </div>
          <button 
            onClick={() => navigateTo('/billing')}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Invoice #</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Patient</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Due Date</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {pendingPayments.length > 0 ? (
                pendingPayments.slice(0, 5).map((invoice) => (
                  <tr key={invoice._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{invoice.invoiceNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{invoice.patientName}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">₹{invoice.total.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{formatDate(invoice.dueDate)}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => navigate(`/billing/${invoice._id}`)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        Pay Now
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-4 py-8 text-center text-gray-400">
                    <DollarSign className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No pending payments</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => navigateTo('/patients')}
          className="bg-white border rounded-xl p-4 hover:shadow-md transition-shadow text-left"
        >
          <UserPlus className="w-8 h-8 text-green-600 mb-2" />
          <p className="font-semibold text-gray-800">Register Patient</p>
          <p className="text-sm text-gray-500 mt-1">Add new patient record</p>
        </button>
        <button
          onClick={() => navigateTo('/appointments')}
          className="bg-white border rounded-xl p-4 hover:shadow-md transition-shadow text-left"
        >
          <Calendar className="w-8 h-8 text-blue-600 mb-2" />
          <p className="font-semibold text-gray-800">Schedule Appointment</p>
          <p className="text-sm text-gray-500 mt-1">Book new appointment</p>
        </button>
        <button
          onClick={() => navigateTo('/billing')}
          className="bg-white border rounded-xl p-4 hover:shadow-md transition-shadow text-left"
        >
          <DollarSign className="w-8 h-8 text-purple-600 mb-2" />
          <p className="font-semibold text-gray-800">Collect Payment</p>
          <p className="text-sm text-gray-500 mt-1">Process invoice payment</p>
        </button>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
