import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const AppointmentCalendar = () => {
  const appointments = [
    { time: '09:00 AM', patient: 'John Doe', type: 'Checkup' },
    { time: '10:30 AM', patient: 'Sarah Smith', type: 'Consultation' },
    { time: '12:00 PM', patient: 'Mike Johnson', type: 'Follow-up' },
    { time: '02:00 PM', patient: 'Emma Wilson', type: 'Emergency' },
    { time: '03:30 PM', patient: 'Robert Brown', type: 'Checkup' },
  ];

  return (
    <div className="space-y-4">
      <Calendar className="border-0 shadow-none" />
      <div className="space-y-2">
        {appointments.map((apt, idx) => (
          <div key={idx} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium">{apt.time}</p>
              <p className="text-xs text-gray-500">{apt.patient}</p>
            </div>
            <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full">{apt.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppointmentCalendar;