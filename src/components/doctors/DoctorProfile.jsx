import { Mail, Phone, Award, Users, Calendar, Clock, MapPin, UserPlus } from 'lucide-react';

const DoctorProfile = ({ doctor }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
          <span className="text-3xl font-bold text-primary-600">
            {doctor.name?.charAt(0) || 'D'}
          </span>
        </div>
        <h3 className="text-xl font-bold mt-3">{doctor.name}</h3>
        <p className="text-primary-600">{doctor.specialty}</p>
        <div className="mt-2">
          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
            doctor.availability === 'available' ? 'bg-green-100 text-green-700' :
            doctor.availability === 'busy' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {doctor.availability?.charAt(0).toUpperCase() + doctor.availability?.slice(1) || 'Available'}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <Award className="w-5 h-5 text-primary-600 mx-auto mb-1" />
          <p className="text-2xl font-bold">{doctor.experience || 0}</p>
          <p className="text-xs text-gray-500">Years Experience</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <Users className="w-5 h-5 text-primary-600 mx-auto mb-1" />
          <p className="text-2xl font-bold">{doctor.patientsCount || 0}</p>
          <p className="text-xs text-gray-500">Total Patients</p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-700">Contact Information</h4>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail className="w-4 h-4 text-gray-400" />
          <span>{doctor.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Phone className="w-4 h-4 text-gray-400" />
          <span>{doctor.phone}</span>
        </div>
      </div>

      {/* Professional Details */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-700">Professional Details</h4>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Qualification:</span>
          <span className="font-medium">{doctor.qualification || 'Not specified'}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Consultation Fee:</span>
          <span className="font-medium text-primary-600">₹{doctor.consultationFee}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Experience:</span>
          <span className="font-medium">{doctor.experience} years</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Member Since:</span>
          <span className="font-medium">{new Date(doctor.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Patients Count Section - Additional */}
      <div className="pt-4 border-t">
        <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <UserPlus className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Patients Treated</p>
              <p className="text-2xl font-bold text-primary-700">{doctor.patientsCount || 0}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Last updated</p>
            <p className="text-xs text-gray-500">{new Date(doctor.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;