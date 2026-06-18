import { Clock, UserPlus, Calendar, FileText } from 'lucide-react';

const activities = [
  { id: 1, type: 'patient', icon: UserPlus, message: 'New patient registered: Emma Wilson', time: '5 minutes ago', color: 'blue' },
  { id: 2, type: 'appointment', icon: Calendar, message: 'Appointment booked with Dr. Smith', time: '1 hour ago', color: 'green' },
  { id: 3, type: 'prescription', icon: FileText, message: 'Prescription issued for John Doe', time: '2 hours ago', color: 'purple' },
];

const colorClasses = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600' },
  green: { bg: 'bg-green-50', text: 'text-green-600' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600' },
};

const RecentActivity = () => {
  return (
    <div className="space-y-3">
      {activities.map((activity) => {
        const classes = colorClasses[activity.color] || colorClasses.blue;
        return (
          <div key={activity.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className={`p-2 ${classes.bg} rounded-lg`}>
              <activity.icon className={`w-4 h-4 ${classes.text}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm">{activity.message}</p>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                <Clock className="w-3 h-3" /> {activity.time}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecentActivity;