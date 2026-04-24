import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/layout/Layout';
import { 
  Users, Calendar, DollarSign, Stethoscope, Activity, 
  TrendingUp, TrendingDown, ArrowRight, Download, RefreshCw,
  Bed, FileText, UserPlus, Clock, CheckCircle, XCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import toast from 'react-hot-toast';
import { dashboardService } from '../services/dashboardService';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    totalRevenue: 0,
    availableDoctors: 0,
    pendingAppointments: 0,
    completedAppointments: 0,
    cancelledAppointments: 0,
    revenueGrowth: 0,
    patientGrowth: 0,
    totalRooms: 0,
    occupiedRooms: 0
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [appointmentStats, setAppointmentStats] = useState([]);
  const [topDoctors, setTopDoctors] = useState([]);
  const [timeRange, setTimeRange] = useState('week');

  useEffect(() => {
    fetchAllDashboardData();
  }, [timeRange]);

  const fetchAllDashboardData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchDashboardStats(),
        fetchRevenueData(),
        fetchRecentAppointments(),
        fetchAppointmentStats(),
        fetchTopDoctors(),
        fetchRecentActivities()
      ]);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const response = await dashboardService.getDashboardStats();
      if (response.success) {
        const data = response.data;
        setStats({
          totalPatients: data.patients?.total || 0,
          todayAppointments: data.appointments?.today || 0,
          totalRevenue: data.revenue?.total || 0,
          availableDoctors: data.doctors?.available || 0,
          pendingAppointments: data.appointments?.pending || 0,
          completedAppointments: data.appointments?.completed || 0,
          cancelledAppointments: data.appointments?.cancelled || 0,
          revenueGrowth: data.revenue?.growth || 0,
          patientGrowth: data.patients?.growth || 0,
          totalRooms: data.rooms?.total || 0,
          occupiedRooms: data.rooms?.occupied || 0
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  const fetchRevenueData = async () => {
    try {
      const response = await dashboardService.getRevenueTrend(timeRange);
      if (response.success) {
        setRevenueData(response.data.revenueData || []);
      }
    } catch (error) {
      console.error('Error fetching revenue data:', error);
    }
  };

  const fetchRecentAppointments = async () => {
    try {
      const response = await dashboardService.getRecentAppointments(5);
      if (response.success) {
        setRecentAppointments(response.data || []);
      }
    } catch (error) {
      console.error('Error fetching recent appointments:', error);
    }
  };

  const fetchAppointmentStats = async () => {
    try {
      const response = await dashboardService.getAppointmentStats();
      if (response.success) {
        const data = response.data;
        setAppointmentStats([
          { status: 'Completed', count: data.completed || 0, color: '#10b981' },
          { status: 'Pending', count: data.pending || 0, color: '#f59e0b' },
          { status: 'Cancelled', count: data.cancelled || 0, color: '#ef4444' }
        ]);
      }
    } catch (error) {
      console.error('Error fetching appointment stats:', error);
    }
  };

  const fetchTopDoctors = async () => {
    try {
      const response = await dashboardService.getTopDoctors(4);
      if (response.success) {
        setTopDoctors(response.data.performance || []);
      }
    } catch (error) {
      console.error('Error fetching top doctors:', error);
    }
  };

  const fetchRecentActivities = async () => {
    try {
      const response = await dashboardService.getRecentActivities();
      if (response.success) {
        const activities = [];
        
        (response.data.patients || []).forEach(patient => {
          activities.push({
            id: `p-${patient._id}`,
            type: 'patient',
            message: `New patient registered: ${patient.name}`,
            time: formatRelativeTime(patient.createdAt),
            icon: UserPlus,
            color: 'blue',
            path: '/patients'
          });
        });
        
        (response.data.appointments || []).forEach(apt => {
          activities.push({
            id: `a-${apt._id}`,
            type: 'appointment',
            message: `Appointment scheduled with ${apt.doctorId?.name || 'Doctor'}`,
            time: formatRelativeTime(apt.createdAt),
            icon: Calendar,
            color: 'green',
            path: '/appointments'
          });
        });
        
        (response.data.invoices || []).forEach(inv => {
          activities.push({
            id: `i-${inv._id}`,
            type: 'payment',
            message: `Payment received of ₹${inv.total}`,
            time: formatRelativeTime(inv.createdAt),
            icon: DollarSign,
            color: 'green',
            path: '/billing'
          });
        });
        
        setRecentActivities(activities.sort((a, b) => a.time.localeCompare(b.time)).slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching recent activities:', error);
    }
  };

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      completed: 'bg-blue-100 text-blue-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  // Navigation handlers
  const navigateTo = (path) => {
    navigate(path);
  };

  const statCards = [
    { 
      title: 'Total Patients', 
      value: stats.totalPatients.toLocaleString(), 
      change: `+${stats.patientGrowth || 0}%`,
      icon: Users, 
      color: 'blue',
      trend: 'up',
      path: '/patients'
    },
    { 
      title: "Today's Appointments", 
      value: stats.todayAppointments, 
      change: `${stats.pendingAppointments} pending`,
      icon: Calendar, 
      color: 'green',
      trend: 'neutral',
      path: '/appointments'
    },
    { 
      title: 'Monthly Revenue', 
      value: `₹${stats.totalRevenue.toLocaleString()}`, 
      change: `+${stats.revenueGrowth || 0}%`,
      icon: DollarSign, 
      color: 'purple',
      trend: 'up',
      path: '/billing'
    },
    { 
      title: 'Available Doctors', 
      value: stats.availableDoctors, 
      change: `${stats.occupiedRooms || 0} rooms occupied`,
      icon: Stethoscope, 
      color: 'orange',
      trend: 'neutral',
      path: '/doctors'
    },
  ];

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 text-white">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0] || 'Admin'}!</h1>
              <p className="text-primary-100 mt-1">Here's what's happening with your clinic today.</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => fetchAllDashboardData()}
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>
          
          {/* Quick Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div 
              onClick={() => navigateTo('/patients')}
              className="bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors"
            >
              <p className="text-primary-100 text-xs">Total Patients</p>
              <p className="text-xl font-bold">{stats.totalPatients.toLocaleString()}</p>
            </div>
            <div 
              onClick={() => navigateTo('/appointments')}
              className="bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors"
            >
              <p className="text-primary-100 text-xs">Appointments Today</p>
              <p className="text-xl font-bold">{stats.todayAppointments}</p>
            </div>
            <div 
              onClick={() => navigateTo('/billing')}
              className="bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors"
            >
              <p className="text-primary-100 text-xs">Total Revenue</p>
              <p className="text-xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
            </div>
            <div 
              onClick={() => navigateTo('/doctors')}
              className="bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors"
            >
              <p className="text-primary-100 text-xs">Active Doctors</p>
              <p className="text-xl font-bold">{stats.availableDoctors}</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statCards.map((stat, index) => (
            <div 
              key={index} 
              onClick={() => navigateTo(stat.path)}
              className="bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className={`text-xs mt-1 flex items-center gap-1 ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {stat.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 bg-${stat.color}-100 rounded-xl`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Revenue Overview</h3>
              <div className="flex gap-2">
                {['week', 'month', 'year'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      timeRange === range 
                        ? 'bg-primary-600 text-white' 
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            {revenueData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month || period" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    formatter={(value) => [`₹${value}`, 'Revenue']}
                    contentStyle={{ borderRadius: '8px', border: 'none' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex justify-center items-center h-[300px] text-gray-400">
                No revenue data available
              </div>
            )}
          </div>

          {/* Appointment Status Pie Chart */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Appointment Status</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={appointmentStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                  label={({ status, percent }) => `${status}: ${(percent * 100).toFixed(0)}%`}
                >
                  {appointmentStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">{stats.completedAppointments}</p>
                <p className="text-xs text-gray-500">Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingAppointments}</p>
                <p className="text-xs text-gray-500">Pending</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{stats.cancelledAppointments}</p>
                <p className="text-xs text-gray-500">Cancelled</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity & Top Doctors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
              <button 
                onClick={() => navigateTo('/patients')}
                className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-3">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity) => {
                  const Icon = activity.icon;
                  const colorClasses = {
                    blue: 'bg-blue-100 text-blue-600',
                    green: 'bg-green-100 text-green-600',
                    purple: 'bg-purple-100 text-purple-600',
                    orange: 'bg-orange-100 text-orange-600',
                  };
                  return (
                    <div 
                      key={activity.id} 
                      onClick={() => navigateTo(activity.path)}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <div className={`p-2 rounded-lg ${colorClasses[activity.color] || 'bg-gray-100 text-gray-600'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-800">{activity.message}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-gray-400">
                  No recent activities
                </div>
              )}
            </div>
          </div>

          {/* Top Doctors */}
          <div className="bg-white rounded-xl shadow-sm border p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Top Performing Doctors</h3>
              <button 
                onClick={() => navigateTo('/doctors')}
                className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-4">
              {topDoctors.length > 0 ? (
                topDoctors.map((doctor) => (
                  <div 
                    key={doctor.id || doctor.name} 
                    onClick={() => navigateTo('/doctors')}
                    className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                  >
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-semibold">{doctor.name?.charAt(0) || 'D'}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{doctor.name}</p>
                      <p className="text-xs text-gray-500">{doctor.appointments || 0} appointments • ₹{(doctor.revenue || 0).toLocaleString()} revenue</p>
                    </div>
                    <Activity className="w-3 h-3 text-green-500" />
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400">
                  No doctor data available
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Appointments Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="px-5 py-4 border-b flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Upcoming Appointments</h3>
            <button 
              onClick={() => navigateTo('/appointments')}
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              View All Schedule <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recentAppointments.length > 0 ? (
                  recentAppointments.map((apt) => (
                    <tr key={apt._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium">{apt.patientId?.name?.charAt(0) || 'P'}</span>
                          </div>
                          <span className="font-medium text-sm">{apt.patientId?.name || 'Unknown'}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm">{apt.doctorId?.name || 'Unknown'}</td>
                      <td className="px-5 py-3 text-sm">{apt.time}</td>
                      <td className="px-5 py-3">
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">{apt.type}</span>
                       </td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2 py-1 rounded-full capitalize ${getStatusColor(apt.status)}`}>
                          {apt.status}
                        </span>
                       </td>
                      <td className="px-5 py-3">
                        <button 
                          onClick={() => navigateTo(`/appointments/${apt._id}`)}
                          className="text-primary-600 hover:text-primary-700 text-sm"
                        >
                          View Details
                        </button>
                       </td>
                     </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-5 py-8 text-center text-gray-400">
                      No appointments scheduled
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => navigateTo('/patients/new')}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-4 text-left hover:shadow-lg transition-shadow"
          >
            <UserPlus className="w-5 h-5 mb-2" />
            <p className="font-semibold">Add Patient</p>
            <p className="text-xs text-blue-100 mt-1">Register new patient</p>
          </button>
          <button 
            onClick={() => navigateTo('/appointments/new')}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-4 text-left hover:shadow-lg transition-shadow"
          >
            <Calendar className="w-5 h-5 mb-2" />
            <p className="font-semibold">Book Appointment</p>
            <p className="text-xs text-green-100 mt-1">Schedule appointment</p>
          </button>
          <button 
            onClick={() => navigateTo('/billing/new')}
            className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-4 text-left hover:shadow-lg transition-shadow"
          >
            <FileText className="w-5 h-5 mb-2" />
            <p className="font-semibold">Create Invoice</p>
            <p className="text-xs text-purple-100 mt-1">Generate bill</p>
          </button>
          <button 
            onClick={() => navigateTo('/reports')}
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-4 text-left hover:shadow-lg transition-shadow"
          >
            <Activity className="w-5 h-5 mb-2" />
            <p className="font-semibold">View Reports</p>
            <p className="text-xs text-orange-100 mt-1">Analytics insights</p>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;