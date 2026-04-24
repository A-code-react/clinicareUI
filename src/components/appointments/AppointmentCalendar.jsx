import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { appointmentService } from '../../services/appointmentService';

const AppointmentCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDateAppointments, setSelectedDateAppointments] = useState([]);

  // Fetch appointments when date changes
  useEffect(() => {
    fetchAppointmentsForDate(selectedDate);
  }, [selectedDate]);

  const fetchAppointmentsForDate = async (date) => {
    setLoading(true);
    try {
      const formattedDate = date.toISOString().split('T')[0];
      const response = await appointmentService.getAll({ 
        date: formattedDate,
        limit: 100 
      });
      if (response.success) {
        setSelectedDateAppointments(response.data);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get appointments for a specific date (for tile content)
  const getAppointmentsForDate = async (date) => {
    try {
      const formattedDate = date.toISOString().split('T')[0];
      const response = await appointmentService.getAll({ 
        date: formattedDate,
        limit: 10 
      });
      return response.success ? response.data : [];
    } catch (error) {
      return [];
    }
  };

  // Custom tile content to show appointment indicators
  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      // This is a simplified version - in production, you'd want to cache these
      return null;
    }
    return null;
  };

  // Custom tile className to highlight days with appointments
  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      // You can add logic to highlight days with appointments
      // For now, return empty string
      return '';
    }
    return '';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border p-4">
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          className="border-0 shadow-none w-full"
          tileClassName="hover:bg-primary-50 rounded-lg transition-colors"
        />
      </div>
      
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-4">
        <h3 className="text-lg font-semibold mb-4">
          Appointments for {selectedDate.toLocaleDateString()}
        </h3>
        
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : selectedDateAppointments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No appointments scheduled for this date
          </div>
        ) : (
          <div className="space-y-3">
            {selectedDateAppointments.map((apt) => (
              <div key={apt._id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{apt.patientId?.name}</p>
                    <p className="text-sm text-gray-500">{apt.time} - {apt.doctorId?.name}</p>
                    <p className="text-xs text-gray-400 capitalize">{apt.type}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                    apt.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    apt.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentCalendar;