import { Calendar, Clock, Users, Award, Phone, Mail, MapPin } from 'lucide-react';

const DoctorProfile = ({ doctor }) => {
  const schedule = [
    { day: 'Monday', time: '09:00 AM - 05:00 PM' },
    { day: 'Tuesday', time: '09:00 AM - 05:00 PM' },
    { day: 'Wednesday', time: '09:00 AM - 05:00 PM' },
    { day: 'Thursday', time: '09:00 AM - 05:00 PM' },
    { day: 'Friday', time: '09:00 AM - 05:00 PM' },
    { day: 'Saturday', time: '10:00 AM - 02:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="text-center">
        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
          <Users className="w-12 h-12 text-primary-600" />
        </div>
        <h3 className="text-xl font-bold mt-3">{doctor.name}</h3>
        <p className="text-primary-600">{doctor.specialty}</p>
        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${
          doctor.availability === 'available' ? 'bg-green-100 text-green-700' :
          doctor.availability === 'busy' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {doctor.availability.charAt(0).toUpperCase() + doctor.availability.slice(1)}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <Award className="w-5 h-5 text-primary-600 mx-auto mb-1" />
          <p className="text-2xl font-bold">{doctor.experience}</p>
          <p className="text-xs text-gray-500">Years Experience</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <Users className="w-5 h-5 text-primary-600 mx-auto mb-1" />
          <p className="text-2xl font-bold">{doctor.patients}</p>
          <p className="text-xs text-gray-500">Total Patients</p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-2">
        <h4 className="font-semibold">Contact Information</h4>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Phone className="w-4 h-4" /> {doctor.phone}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail className="w-4 h-4" /> {doctor.email || 'doctor@clinicare.com'}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" /> Clinic Address, City
        </div>
      </div>

      {/* Schedule */}
      <div>
        <h4 className="font-semibold mb-3">Weekly Schedule</h4>
        <div className="space-y-2">
          {schedule.map((slot) => (
            <div key={slot.day} className="flex justify-between text-sm py-1 border-b">
              <span className="font-medium">{slot.day}</span>
              <span className="text-gray-600">{slot.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;