import { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import StatCard from '../components/dashboard/StatCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import AppointmentCalendar from '../components/dashboard/AppointmentCalendar';
import RecentActivity from '../components/dashboard/RecentActivity';
import Button from '../components/common/Button';
import { Users, Calendar, DollarSign, Stethoscope, Plus } from 'lucide-react';

const Dashboard = ({ userRole = 'admin' }) => {
  const [stats, setStats] = useState({
    totalPatients: 1247,
    appointmentsToday: 28,
    revenue: 45620,
    availableDoctors: 12
  });

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, Dr. Sarah</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" icon={<Plus className="w-4 h-4" />}>
              Add Patient
            </Button>
            <Button icon={<Calendar className="w-4 h-4" />}>
              Book Appointment
            </Button>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Patients" 
            value={stats.totalPatients} 
            change="+12%"
            icon={Users}
            color="blue"
          />
          <StatCard 
            title="Appointments Today" 
            value={stats.appointmentsToday} 
            change="+3"
            icon={Calendar}
            color="green"
          />
          <StatCard 
            title="Revenue (Monthly)" 
            value={`₹${stats.revenue.toLocaleString()}`} 
            change="+18%"
            icon={DollarSign}
            color="purple"
          />
          <StatCard 
            title="Available Doctors" 
            value={stats.availableDoctors} 
            change="2 on leave"
            icon={Stethoscope}
            color="orange"
          />
        </div>
        
        {/* Charts and Calendar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card">
            <h3 className="text-lg font-semibold mb-4">Revenue Analytics</h3>
            <RevenueChart />
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Today's Schedule</h3>
            <AppointmentCalendar />
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <RecentActivity />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;