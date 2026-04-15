import { Calendar, Clock, User, Stethoscope, MoreVertical, CheckCircle, Clock as Pending, XCircle } from 'lucide-react';

const AppointmentCard = ({ appointment, onView, onStatusChange }) => {
  const statusConfig = {
    completed: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
    pending: { icon: Pending, color: 'text-yellow-600', bg: 'bg-yellow-100' },
    cancelled: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100' },
  };

  const StatusIcon = statusConfig[appointment.status]?.icon || Pending;
  const statusColor = statusConfig[appointment.status]?.color || 'text-gray-600';
  const statusBg = statusConfig[appointment.status]?.bg || 'bg-gray-100';

  return (
    <div className="card hover:shadow-md transition-all cursor-pointer" onClick={() => onView(appointment)}>
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">{appointment.patient}</h4>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-0.5">
              <Stethoscope className="w-3 h-3" />
              <span>{appointment.doctor}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBg} ${statusColor}`}>
            <StatusIcon className="w-3 h-3" />
            {appointment.status}
          </span>
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>{appointment.date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4 text-gray-400" />
          <span>{appointment.time}</span>
        </div>
      </div>

      {appointment.type && (
        <div className="mt-3 pt-3 border-t">
          <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
            {appointment.type}
          </span>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;