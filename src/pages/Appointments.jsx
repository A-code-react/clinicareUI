import { useState } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Drawer from '../components/common/Drawer';
import BookAppointmentStepper from '../components/appointments/BookAppointmentStepper';
import AppointmentsList from '../components/appointments/AppointmentsList';
import AppointmentCalendar from '../components/appointments/AppointmentCalendar';
import { Calendar as CalendarIcon, List, Plus } from 'lucide-react';

const Appointments = ({ userRole = 'admin' }) => {
  const [view, setView] = useState('list');
  const [showBookDrawer, setShowBookDrawer] = useState(false);

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>
            <p className="text-gray-500 mt-1">Schedule and manage patient appointments</p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowBookDrawer(true)}>
            Book Appointment
          </Button>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setView('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              view === 'list' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <List className="w-4 h-4" />
            List View
          </button>
          <button
            onClick={() => setView('calendar')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              view === 'calendar' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            Calendar View
          </button>
        </div>

        {/* Content */}
        {view === 'list' ? <AppointmentsList /> : <AppointmentCalendar />}

        {/* Book Appointment Drawer */}
        <Drawer 
          isOpen={showBookDrawer} 
          onClose={() => setShowBookDrawer(false)}
          title="Book New Appointment"
          size="large"
        >
          <BookAppointmentStepper onSuccess={() => setShowBookDrawer(false)} />
        </Drawer>
      </div>
    </Layout>
  );
};

export default Appointments;