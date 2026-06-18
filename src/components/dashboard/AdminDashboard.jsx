import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Calendar, DollarSign, Stethoscope, TrendingUp, TrendingDown, 
  ArrowRight, Bed, Activity, Download, RefreshCw
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import toast from 'react-hot-toast';
import { dashboardService } from '../../services/dashboardService';

const AdminDashboard = () => {
  const navigate = useNavigate();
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
  const [revenueData, setRevenueData] = useState([]);
  const [appointmentStats, setAppointmentStats] = useState([]);
  const [topDoctors, setTopDoctors] = useState([]);
  const [timeRange, setTimeRange] = useState('week');

  useEffect(() => {
    fetchAdminData();
  }, [timeRange]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchDashboardStats(),
        fetchRevenueData(),
        fetchAppointmentStats(),
        fetchTopDoctors(),
      ]);
    } catch (error) { toast.error('Failed to load dashboard data');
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
    } catch (error) { }
  };

  const fetchRevenueData = async () => {
    try {
      const response = await dashboardService.getRevenueTrend(timeRange);
      if (response.success) {
        setRevenueData(response.data.revenueData || []);
      }
    } catch (error) { }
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
    } catch (error) { }
  };

  const fetchTopDoctors = async () => {
    try {
      const response = await dashboardService.getTopDoctors(4);
      if (response.success) {
        setTopDoctors(response.data.performance || []);
      }
    } catch (error) { }
  };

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
      title: 'Room Occupancy', 
      value: `${stats.occupiedRooms}/${stats.totalRooms}`, 
      change: `${Math.round((stats.occupiedRooms / stats.totalRooms) * 100)}% occupied`,
      icon: Bed, 
      color: 'orange',
      trend: 'neutral',
      path: '/rooms'
    },
  ];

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
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 text-white">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Administrator Dashboard</h1>
            <p className="text-primary-100 mt-1">System overview and key metrics</p>
          </div>
          <button 
            onClick={() => fetchAdminData()}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stat Cards */}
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
            <h3 className="text-lg font-semibold text-gray-800">Revenue Trend</h3>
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
              No revenue data
            </div>
          )}
        </div>

        {/* Appointment Status */}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topDoctors.length > 0 ? (
            topDoctors.map((doctor) => (
              <div 
                key={doctor.id || doctor.name} 
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">{doctor.name?.charAt(0) || 'D'}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{doctor.name}</p>
                    <p className="text-xs text-gray-500">{doctor.specialty || 'Specialist'}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-500">Appointments</p>
                    <p className="font-semibold text-gray-800">{doctor.appointments || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Revenue</p>
                    <p className="font-semibold text-green-600">₹{(doctor.revenue || 0).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-8 text-gray-400">
              No doctor data available
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
