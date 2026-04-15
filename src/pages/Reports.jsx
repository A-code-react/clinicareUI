import { useState } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { BarChart3, Download, Calendar, TrendingUp, Users, DollarSign } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Reports = ({ userRole = 'admin' }) => {
  const [dateRange, setDateRange] = useState({ start: '2024-01-01', end: '2024-01-31' });

  const revenueData = [
    { month: 'Week 1', revenue: 12500, patients: 45 },
    { month: 'Week 2', revenue: 14800, patients: 52 },
    { month: 'Week 3', revenue: 13200, patients: 48 },
    { month: 'Week 4', revenue: 15620, patients: 58 },
  ];

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
            <p className="text-gray-500 mt-1">View clinic performance metrics</p>
          </div>
          <div className="flex gap-3">
            <div className="flex gap-2">
              <input
                type="date"
                className="input w-auto"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
              <input
                type="date"
                className="input w-auto"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
            </div>
            <Button variant="outline" icon={<Download className="w-4 h-4" />}>Export</Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-2xl font-bold">₹56,120</p>
                <p className="text-xs text-green-600 mt-1">↑ 18% from last period</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Patients</p>
                <p className="text-2xl font-bold">203</p>
                <p className="text-xs text-green-600 mt-1">↑ 12 new patients</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Appointments</p>
                <p className="text-2xl font-bold">187</p>
                <p className="text-xs text-green-600 mt-1">85% completion rate</p>
              </div>
              <Calendar className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg. Bill Value</p>
                <p className="text-2xl font-bold">₹2,850</p>
                <p className="text-xs text-green-600 mt-1">↑ 5% increase</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
                <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Patient Visits</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="patients" fill="#10b981" radius={8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Services */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Top Services</h3>
          <div className="space-y-3">
            {[
              { service: 'Consultation', count: 187, revenue: 93500 },
              { service: 'Blood Tests', count: 142, revenue: 71000 },
              { service: 'X-Ray', count: 89, revenue: 44500 },
              { service: 'Pharmacy', count: 234, revenue: 35100 },
            ].map((service, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{service.service}</p>
                  <p className="text-sm text-gray-500">{service.count} services</p>
                </div>
                <p className="font-semibold text-primary-600">₹{service.revenue.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;