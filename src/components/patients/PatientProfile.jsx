import { Mail, Phone, MapPin, Calendar, Heart, Activity, User, AlertCircle } from 'lucide-react';

const PatientProfile = ({ patient }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
          <span className="text-3xl font-bold text-primary-600">
            {patient.name?.charAt(0) || 'P'}
          </span>
        </div>
        <h3 className="text-xl font-bold mt-3">{patient.name}</h3>
        <p className="text-gray-500">Patient ID: {patient._id?.slice(-8)}</p>
        <div className="mt-2">
          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
            patient.status === 'active' ? 'bg-green-100 text-green-700' :
            patient.status === 'admitted' ? 'bg-blue-100 text-blue-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {patient.status?.charAt(0).toUpperCase() + patient.status?.slice(1) || 'Active'}
          </span>
        </div>
      </div>

      {/* Personal Information */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-700 flex items-center gap-2">
          <User className="w-4 h-4 text-primary-600" />
          Personal Information
        </h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-gray-500">Age</p>
            <p className="font-medium">{patient.age} years</p>
          </div>
          <div>
            <p className="text-gray-500">Gender</p>
            <p className="font-medium">{patient.gender || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-gray-500">Blood Group</p>
            <p className="font-medium">{patient.bloodGroup || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-gray-500">Registered On</p>
            <p className="font-medium">{new Date(patient.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-700 flex items-center gap-2">
          <Phone className="w-4 h-4 text-primary-600" />
          Contact Information
        </h4>
        <div className="flex items-center gap-2 text-sm">
          <Mail className="w-4 h-4 text-gray-400" />
          <span>{patient.email || 'Not provided'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Phone className="w-4 h-4 text-gray-400" />
          <span>{patient.phone}</span>
        </div>
      </div>

      {/* Address */}
      {patient.address && (patient.address.street || patient.address.city) && (
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-700 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary-600" />
            Address
          </h4>
          <div className="text-sm text-gray-600">
            <p>{patient.address.street}</p>
            <p>{patient.address.city}, {patient.address.state}</p>
            <p>{patient.address.pincode}, {patient.address.country}</p>
          </div>
        </div>
      )}

      {/* Medical Information (if available) */}
      {patient.medicalHistory && patient.medicalHistory.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-700 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary-600" />
            Medical History
          </h4>
          <div className="space-y-2">
            {patient.medicalHistory.map((record, idx) => (
              <div key={idx} className="p-2 bg-gray-50 rounded-lg text-sm">
                <p className="font-medium">{record.condition}</p>
                <p className="text-gray-500 text-xs">Diagnosed: {new Date(record.diagnosedDate).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Allergies */}
      {patient.allergies && patient.allergies.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-primary-600" />
            Allergies
          </h4>
          <div className="flex flex-wrap gap-2">
            {patient.allergies.map((allergy, idx) => (
              <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                {allergy}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientProfile;