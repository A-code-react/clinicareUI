import { useState } from 'react';
import { Calendar, Clock, User, Stethoscope, MoreVertical, CheckCircle, Clock as Pending, XCircle } from 'lucide-react';

const AppointmentsList = () => {
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'John Doe', doctor: 'Dr. Sarah Smith', date: '2024-01-15', time: '09:00 AM', status: 'completed', type: 'Checkup' },
    { id: 2, patient: 'Emma Wilson', doctor: 'Dr. Mike Johnson', date: '2024-01-15', time: '10:30 AM', status: 'pending', type: 'Consultation' },
    { id: 3, patient: 'Robert Brown', doctor: 'Dr. Sarah Smith', date: '2024-01-15', time: '02:00 PM', status: 'cancelled', type: 'Emergency' },
    { id: 4, patient: 'Lisa Anderson', doctor: 'Dr. Mike Johnson', date: '2024-01-16', time: '11:00 AM', status: 'pending', type: 'Follow-up' },
  ]);

  const getStatusBadge = (status) => {
    const badges = {
      completed: { class: 'bg-green-100 text-green-700', icon: CheckCircle, text: 'Completed' },
      pending: { class: 'bg-yellow-100 text-yellow-700', icon: Pending, text: 'Pending' },
      cancelled: { class: 'bg-red-100 text-red-700', icon: XCircle, text: 'Cancelled' },
    };
    const badge = badges[status];
    const Icon = badge.icon;
    return (
      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${badge.class}`}>
        <Icon className="w-3 h-3" /> {badge.text}
      </span>
    );
  };

  return (
    <div className="card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {appointments.map((apt) => (
              <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">{apt.patient}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{apt.doctor}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="w-3 h-3 text-gray-400" /> {apt.date}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" /> {apt.time}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm">{apt.type}</span>
                </td>
                <td className="px-4 py-3">
                  {getStatusBadge(apt.status)}
                </td>
                <td className="px-4 py-3">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentsList;