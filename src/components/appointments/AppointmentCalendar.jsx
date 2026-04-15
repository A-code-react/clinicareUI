import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const AppointmentCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const timeSlots = [
    { time: '09:00 AM', available: true, patient: null },
    { time: '09:30 AM', available: false, patient: 'John Doe' },
    { time: '10:00 AM', available: true, patient: null },
    { time: '10:30 AM', available: false, patient: 'Sarah Smith' },
    { time: '11:00 AM', available: true, patient: null },
    { time: '11:30 AM', available: true, patient: null },
    { time: '12:00 PM', available: false, patient: 'Mike Johnson' },
    { time: '02:00 PM', available: true, patient: null },
    { time: '02:30 PM', available: true, patient: null },
    { time: '03:00 PM', available: false, patient: 'Emma Wilson' },
    { time: '03:30 PM', available: true, patient: null },
    { time: '04:00 PM', available: true, patient: null },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 card">
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          className="border-0 shadow-none"
          tileClassName="hover:bg-primary-50"
        />
      </div>
      
      <div className="lg:col-span-2 card">
        <h3 className="text-lg font-semibold mb-4">
          Time Slots for {selectedDate.toLocaleDateString()}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {timeSlots.map((slot, idx) => (
            <button
              key={idx}
              disabled={!slot.available}
              className={`p-3 rounded-lg text-sm font-medium transition-all ${
                slot.available
                  ? 'bg-primary-50 text-primary-700 hover:bg-primary-100 cursor-pointer'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <div>{slot.time}</div>
              {!slot.available && (
                <div className="text-xs mt-1 text-gray-500">{slot.patient}</div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppointmentCalendar;