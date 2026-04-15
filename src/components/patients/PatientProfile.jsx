import { useState } from 'react';
import { User, FileText, Calendar, Pill, Activity, Mail, Phone, MapPin } from 'lucide-react';

const PatientProfile = ({ patient }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'history', label: 'Medical History', icon: FileText },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
          <User className="w-8 h-8 text-primary-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold">{patient.name}</h3>
          <p className="text-gray-500">Patient ID: {patient.id}</p>
        </div>
        <button className="btn-primary">Edit Profile</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id 
                ? 'text-primary-600 border-b-2 border-primary-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium">john.doe@example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium">{patient.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-sm font-medium">123 Main St, Mumbai, India</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Activity className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Blood Group</p>
                <p className="text-sm font-medium">A+</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4">
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">Medical History</h3>
            <p className="text-gray-400 mt-2">Patient's complete medical history will be displayed here</p>
          </div>
          <div className="space-y-3">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-gray-800">Previous Conditions</h4>
              <p className="text-sm text-gray-600 mt-1">Hypertension (2019), Diabetes Type 2 (2021)</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-gray-800">Allergies</h4>
              <p className="text-sm text-gray-600 mt-1">Penicillin, Shellfish</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-gray-800">Surgeries</h4>
              <p className="text-sm text-gray-600 mt-1">Appendectomy (2018), Knee Surgery (2022)</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'appointments' && (
        <div className="space-y-4">
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">Appointment History</h3>
            <p className="text-gray-400 mt-2">All past and upcoming appointments will be listed here</p>
          </div>
          <div className="space-y-3">
            <div className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium text-gray-800">Dr. Sarah Smith - Cardiology</h4>
                  <p className="text-sm text-gray-600">March 15, 2024 - 10:00 AM</p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Completed</span>
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium text-gray-800">Dr. Mike Johnson - Neurology</h4>
                  <p className="text-sm text-gray-600">April 20, 2024 - 2:30 PM</p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Upcoming</span>
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium text-gray-800">Dr. Lisa Brown - Pediatrics</h4>
                  <p className="text-sm text-gray-600">February 10, 2024 - 11:15 AM</p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Completed</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div className="space-y-4">
          <div className="text-center py-8">
            <Pill className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">Prescription History</h3>
            <p className="text-gray-400 mt-2">All prescribed medications and treatments will be shown here</p>
          </div>
          <div className="space-y-3">
            <div className="p-4 border rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-800">Amlodipine 5mg</h4>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Active</span>
              </div>
              <p className="text-sm text-gray-600">Dr. Sarah Smith - Cardiology</p>
              <p className="text-sm text-gray-500 mt-1">Take once daily, Started: March 15, 2024</p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-800">Metformin 500mg</h4>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Completed</span>
              </div>
              <p className="text-sm text-gray-600">Dr. Mike Johnson - Internal Medicine</p>
              <p className="text-sm text-gray-500 mt-1">Twice daily with meals, Completed: February 28, 2024</p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-800">Ibuprofen 400mg</h4>
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Discontinued</span>
              </div>
              <p className="text-sm text-gray-600">Dr. Lisa Brown - Pediatrics</p>
              <p className="text-sm text-gray-500 mt-1">As needed for pain, Discontinued: January 15, 2024</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientProfile;