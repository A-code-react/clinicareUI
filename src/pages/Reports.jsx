import { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { Download, Calendar, TrendingUp, Users, DollarSign, Loader, Activity, FileText, ChevronDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import toast from 'react-hot-toast';
import { reportService } from '../services/reportService';

const Reports = ({ userRole = 'admin' }) => {
  const [loading, setLoading] = useState(true);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [topServices, setTopServices] = useState([]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [dateRange, setDateRange] = useState({ 
    start: new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0], 
    end: new Date().toISOString().split('T')[0] 
  });

  useEffect(() => {
    fetchDashboardData();
    fetchRevenueData();
    fetchTopServices();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await reportService.getDashboardStats();
      if (response.success) {
        setDashboardStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      toast.error('Failed to load dashboard data');
    }
  };

  const fetchRevenueData = async () => {
    setLoading(true);
    try {
      const response = await reportService.getRevenueAnalytics({
        startDate: dateRange.start,
        endDate: dateRange.end
      });
      if (response.success) {
        setRevenueData(response.data.revenueData);
      }
    } catch (error) {
      console.error('Error fetching revenue data:', error);
      toast.error('Failed to load revenue data');
    } finally {
      setLoading(false);
    }
  };

  const fetchTopServices = async () => {
    try {
      const response = await reportService.getTopServices({
        startDate: dateRange.start,
        endDate: dateRange.end
      });
      if (response.success) {
        setTopServices(response.data);
      }
    } catch (error) {
      console.error('Error fetching top services:', error);
    }
  };

  const handleDateRangeChange = async () => {
    await fetchRevenueData();
    await fetchTopServices();
  };

  const handleExport = async (type) => {
    setShowExportMenu(false);
    try {
      const response = await reportService.exportReport({
        type,
        startDate: dateRange.start,
        endDate: dateRange.end
      });
      if (response.success && response.data.length > 0) {
        const headers = Object.keys(response.data[0] || {});
        const csvRows = [
          headers.join(','),
          ...response.data.map(row => headers.map(h => JSON.stringify(row[h] || '')).join(','))
        ];
        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${type}_report_${dateRange.start}_to_${dateRange.end}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('Report exported successfully');
      } else {
        toast.error('No data to export');
      }
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  if (loading && !dashboardStats) {
    return (
      <Layout userRole={userRole}>
        <div className="flex justify-center items-center h-64">
          <Loader className="w-8 h-8 animate-spin text-primary-600" />
        </div>
      </Layout>
    );
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <Layout userRole={userRole}>
      <div className="space-y-4 sm:space-y-6">
        {/* Header - Responsive */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Reports & Analytics</h1>
            <p className="text-sm text-gray-500 mt-1">View clinic performance metrics</p>
          </div>
          
          {/* Date Range & Export - Responsive */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex flex-col xs:flex-row gap-2">
              <input
                type="date"
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
              <input
                type="date"
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
              <Button variant="outline" size="sm" onClick={handleDateRangeChange}>
                Apply
              </Button>
            </div>
            
            {/* Export Dropdown - Responsive */}
            <div className="relative">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="w-full sm:w-auto"
              >
                <Download className="w-4 h-4 mr-1" />
                Export
                <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
              {showExportMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-10">
                  <button onClick={() => handleExport('patients')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Patients Report</button>
                  <button onClick={() => handleExport('appointments')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Appointments Report</button>
                  <button onClick={() => handleExport('revenue')} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Revenue Report</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards - Responsive Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Total Revenue</p>
                <p className="text-lg sm:text-2xl font-bold">₹{dashboardStats?.revenue?.total?.toLocaleString() || 0}</p>
                <p className="text-xs text-green-600 mt-1">↑ {dashboardStats?.revenue?.monthly ? ((dashboardStats.revenue.monthly / dashboardStats.revenue.total) * 100).toFixed(1) : 0}% this month</p>
              </div>
              <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Total Patients</p>
                <p className="text-lg sm:text-2xl font-bold">{dashboardStats?.patients?.total || 0}</p>
                <p className="text-xs text-green-600 mt-1">↑ {dashboardStats?.patients?.newThisMonth || 0} new this month</p>
              </div>
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Appointments</p>
                <p className="text-lg sm:text-2xl font-bold">{dashboardStats?.appointments?.total || 0}</p>
                <p className="text-xs text-green-600 mt-1">{dashboardStats?.appointments?.completionRate || 0}% completion</p>
              </div>
              <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-500">Avg. Bill Value</p>
                <p className="text-lg sm:text-2xl font-bold">₹{dashboardStats?.revenue?.averageBillValue?.toLocaleString() || 0}</p>
                <p className="text-xs text-gray-500 mt-1">Per patient</p>
              </div>
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Charts - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold mb-4">Revenue Trend</h3>
            <div className="w-full h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month || period" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
                  <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold mb-4">Top Services</h3>
            <div className="w-full h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topServices}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="service" tick={{ fontSize: 10 }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
                  <Bar dataKey="revenue" fill="#10b981" radius={8} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Patient Demographics - Responsive */}
        {dashboardStats?.patients?.demographics && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold mb-4">Age Distribution</h3>
              <div className="w-full h-[250px] sm:h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dashboardStats.patients.demographics.byAge}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ range, percent }) => `${range}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={window.innerWidth < 640 ? 60 : 80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {dashboardStats.patients.demographics.byAge.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold mb-4">Blood Group Distribution</h3>
              <div className="w-full h-[250px] sm:h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dashboardStats.patients.demographics.byBloodGroup.filter(b => b._id)}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ _id, percent }) => `${_id}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={window.innerWidth < 640 ? 60 : 80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {dashboardStats.patients.demographics.byBloodGroup.filter(b => b._id).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Top Services Table - Responsive */}
        <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold mb-4">Top Services by Revenue</h3>
          <div className="space-y-2 sm:space-y-3">
            {topServices.slice(0, 5).map((service, idx) => (
              <div key={idx} className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-2 p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm sm:text-base">{service.service}</p>
                  <p className="text-xs text-gray-500">{service.count} services</p>
                </div>
                <p className="font-semibold text-primary-600 text-sm sm:text-base">₹{service.revenue.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;