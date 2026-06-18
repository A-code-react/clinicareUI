import { useState } from 'react';
import { Search, Filter, Stethoscope, Mail, Phone, MoreVertical } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const DoctorsList = ({ doctors, onViewDoctor, onEditDoctor }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialty, setFilterSpecialty] = useState('all');

  const specialties = ['All', 'Cardiologist', 'Neurologist', 'Pediatrician', 'Dermatologist', 'Orthopedic'];

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterSpecialty === 'all' || doctor.specialty === filterSpecialty)
  );

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search doctors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>
        <select
          value={filterSpecialty}
          onChange={(e) => setFilterSpecialty(e.target.value)}
          className="input w-auto"
        >
          {specialties.map(spec => (
            <option key={spec} value={spec.toLowerCase()}>{spec}</option>
          ))}
        </select>
        <Button variant="outline" icon={<Filter className="w-4 h-4" />}>
          More Filters
        </Button>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="cursor-pointer" onClick={() => onViewDoctor(doctor)}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
                  <Stethoscope className="w-7 h-7 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                  <p className="text-sm text-primary-600">{doctor.specialty}</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEditDoctor(doctor);
                }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>{doctor.email || 'doctor@clinicare.com'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{doctor.phone}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500">Experience</p>
                <p className="text-sm font-medium">{doctor.experience} years</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Patients</p>
                <p className="text-sm font-medium">{doctor.patients}+</p>
              </div>
              <div>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  doctor.availability === 'available' ? 'bg-green-100 text-green-700' :
                  doctor.availability === 'busy' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {doctor.availability}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <Stethoscope className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600">No doctors found</h3>
          <p className="text-gray-400 mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default DoctorsList;