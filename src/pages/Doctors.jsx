// import { useState } from 'react';
// import Layout from '../components/layout/Layout';
// import Button from '../components/common/Button';
// import Table from '../components/common/Table';
// import Drawer from '../components/common/Drawer';
// import DoctorForm from '../components/doctors/DoctorForm';
// import DoctorProfile from '../components/doctors/DoctorProfile';
// import { Search, UserPlus, MoreVertical, Stethoscope } from 'lucide-react';

// const Doctors = ({ userRole = 'admin' }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [showProfileDrawer, setShowProfileDrawer] = useState(false);
//   const [showAddDrawer, setShowAddDrawer] = useState(false);
//   const [filterSpecialty, setFilterSpecialty] = useState('all');

//   const doctors = [
//     { id: 1, name: 'Dr. Sarah Smith', specialty: 'Cardiologist', experience: 12, availability: 'available', phone: '+91 98765 43210', patients: 124 },
//     { id: 2, name: 'Dr. Mike Johnson', specialty: 'Neurologist', experience: 8, availability: 'busy', phone: '+91 98765 43211', patients: 98 },
//     { id: 3, name: 'Dr. Lisa Brown', specialty: 'Pediatrician', experience: 10, availability: 'available', phone: '+91 98765 43212', patients: 156 },
//     { id: 4, name: 'Dr. Robert Wilson', specialty: 'Dermatologist', experience: 6, availability: 'on-leave', phone: '+91 98765 43213', patients: 67 },
//   ];

//   const specialties = ['Cardiologist', 'Neurologist', 'Pediatrician', 'Dermatologist'];

//   const columns = [
//     { key: 'name', label: 'Doctor Name', sortable: true },
//     { key: 'specialty', label: 'Specialization' },
//     { key: 'experience', label: 'Experience (Years)', sortable: true },
//     { key: 'availability', label: 'Status' },
//     { key: 'patients', label: 'Total Patients', sortable: true },
//     { key: 'actions', label: 'Actions' },
//   ];

//   const filteredDoctors = doctors.filter(doctor =>
//     doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
//     (filterSpecialty === 'all' || doctor.specialty === filterSpecialty)
//   );

//   return (
//     <Layout userRole={userRole}>
//       <div className="space-y-6">
//         {/* Header */}
//         <div className="flex justify-between items-center">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-800">Doctors</h1>
//             <p className="text-gray-500 mt-1">Manage doctor profiles and schedules</p>
//           </div>
//           <Button icon={<UserPlus className="w-4 h-4" />} onClick={() => setShowAddDrawer(true)}>
//             Add Doctor
//           </Button>
//         </div>

//         {/* Filters */}
//         <div className="card">
//           <div className="flex flex-wrap gap-4">
//             <div className="flex-1 min-w-[200px]">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Search doctors..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="input pl-10"
//                 />
//               </div>
//             </div>
//             <select
//               value={filterSpecialty}
//               onChange={(e) => setFilterSpecialty(e.target.value)}
//               className="input w-auto"
//             >
//               <option value="all">All Specialties</option>
//               {specialties.map(spec => <option key={spec} value={spec}>{spec}</option>)}
//             </select>
//           </div>
//         </div>

//         {/* Doctors Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredDoctors.map((doctor) => (
//             <div key={doctor.id} className="card hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
//               setSelectedDoctor(doctor);
//               setShowProfileDrawer(true);
//             }}>
//               <div className="flex items-start justify-between">
//                 <div className="flex items-center gap-3">
//                   <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
//                     <Stethoscope className="w-6 h-6 text-primary-600" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
//                     <p className="text-sm text-primary-600">{doctor.specialty}</p>
//                   </div>
//                 </div>
//                 <button className="p-1 hover:bg-gray-100 rounded">
//                   <MoreVertical className="w-4 h-4 text-gray-400" />
//                 </button>
//               </div>
//               <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-3 text-sm">
//                 <div>
//                   <p className="text-gray-500">Experience</p>
//                   <p className="font-medium">{doctor.experience} years</p>
//                 </div>
//                 <div>
//                   <p className="text-gray-500">Patients</p>
//                   <p className="font-medium">{doctor.patients}+</p>
//                 </div>
//                 <div className="col-span-2">
//                   <p className="text-gray-500">Status</p>
//                   <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
//                     doctor.availability === 'available' ? 'bg-green-100 text-green-700' :
//                     doctor.availability === 'busy' ? 'bg-yellow-100 text-yellow-700' :
//                     'bg-red-100 text-red-700'
//                   }`}>
//                     {doctor.availability.charAt(0).toUpperCase() + doctor.availability.slice(1)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Drawers */}
//         <Drawer isOpen={showProfileDrawer} onClose={() => setShowProfileDrawer(false)} title="Doctor Profile">
//           {selectedDoctor && <DoctorProfile doctor={selectedDoctor} />}
//         </Drawer>

//         <Drawer isOpen={showAddDrawer} onClose={() => setShowAddDrawer(false)} title="Add New Doctor" size="large">
//           <DoctorForm onSuccess={() => setShowAddDrawer(false)} />
//         </Drawer>
//       </div>
//     </Layout>
//   );
// };

// export default Doctors;


import { useState } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Drawer from '../components/common/Drawer';
import Pagination from '../components/common/Pagination';
import AdvancedFilters from '../components/common/AdvancedFilters';
import DoctorForm from '../components/doctors/DoctorForm';
import DoctorProfile from '../components/doctors/DoctorProfile';
import { Search, UserPlus, Stethoscope, Filter } from 'lucide-react';

const Doctors = ({ userRole = 'admin' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [filterSpecialty, setFilterSpecialty] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    experienceRange: { min: '', max: '' },
    feeRange: { min: '', max: '' },
    availability: '',
    qualification: '',
  });

  // All 15 medical specialties with doctor data
  const specialtiesList = [
    'Allergy and Immunology',
    'Anesthesiology',
    'Cardiology',
    'Dermatology',
    'Emergency Medicine',
    'Family Medicine',
    'Internal Medicine',
    'Neurology',
    'Obstetrics and Gynecology',
    'Oncology',
    'Orthopedic Surgery',
    'Pediatrics',
    'Psychiatry',
    'Radiology',
    'Urology'
  ];

  const advancedFiltersConfig = [
    {
      title: 'Experience & Qualification',
      filters: [
        { key: 'experienceRange', label: 'Experience (Years)', type: 'range' },
        { key: 'qualification', label: 'Qualification', type: 'select', options: ['MD', 'DM', 'DNB', 'MS', 'MCh', 'PhD', 'DVD', 'DGO', 'DPM', 'DMRD', 'DCH'] },
      ]
    },
    {
      title: 'Consultation & Availability',
      filters: [
        { key: 'feeRange', label: 'Consultation Fee (₹)', type: 'range' },
        { key: 'availability', label: 'Status', type: 'select', options: ['available', 'busy', 'on-leave'] },
      ]
    }
  ];

  const doctors = [
    // Allergy and Immunology
    { id: 1, name: 'Dr. Prabhakar Sharma', specialty: 'Allergy and Immunology', experience: 15, availability: 'available', phone: '+91 98765 43201', patients: 245, email: 'dr.prabhakar@clinicare.com', qualification: 'MD, PhD', consultationFee: 1500 },
    { id: 2, name: 'Dr. Reshma Patil', specialty: 'Allergy and Immunology', experience: 8, availability: 'busy', phone: '+91 98765 43202', patients: 156, email: 'dr.reshma@clinicare.com', qualification: 'MD, DNB', consultationFee: 1200 },
    
    // Anesthesiology
    { id: 3, name: 'Dr. Ramkrishna Iyer', specialty: 'Anesthesiology', experience: 20, availability: 'available', phone: '+91 98765 43203', patients: 89, email: 'dr.ram@clinicare.com', qualification: 'MD, FNB', consultationFee: 2000 },
    { id: 4, name: 'Dr. Anita Deshmukh', specialty: 'Anesthesiology', experience: 12, availability: 'on-leave', phone: '+91 98765 43204', patients: 234, email: 'dr.anita@clinicare.com', qualification: 'MD, DNB', consultationFee: 1800 },
    
    // Cardiology
    { id: 5, name: 'Dr. Suresh Kumar', specialty: 'Cardiology', experience: 18, availability: 'available', phone: '+91 98765 43205', patients: 567, email: 'dr.suresh@clinicare.com', qualification: 'DM, MD', consultationFee: 2500 },
    { id: 6, name: 'Dr. Priya Mehta', specialty: 'Cardiology', experience: 10, availability: 'busy', phone: '+91 98765 43206', patients: 345, email: 'dr.priya@clinicare.com', qualification: 'DNB, MD', consultationFee: 2200 },
    
    // Dermatology
    { id: 7, name: 'Dr. Vikram Singh', specialty: 'Dermatology', experience: 14, availability: 'available', phone: '+91 98765 43207', patients: 432, email: 'dr.vikram@clinicare.com', qualification: 'MD, DVD', consultationFee: 1800 },
    { id: 8, name: 'Dr. Neha Gupta', specialty: 'Dermatology', experience: 7, availability: 'available', phone: '+91 98765 43208', patients: 289, email: 'dr.neha@clinicare.com', qualification: 'MD, DNB', consultationFee: 1500 },
    
    // Emergency Medicine
    { id: 9, name: 'Dr. Rajesh Nair', specialty: 'Emergency Medicine', experience: 16, availability: 'busy', phone: '+91 98765 43209', patients: 678, email: 'dr.rajesh@clinicare.com', qualification: 'MD, FNB', consultationFee: 2000 },
    { id: 10, name: 'Dr. Swati Joshi', specialty: 'Emergency Medicine', experience: 9, availability: 'available', phone: '+91 98765 43210', patients: 423, email: 'dr.swati@clinicare.com', qualification: 'MD, DNB', consultationFee: 1700 },
    
    // Family Medicine
    { id: 11, name: 'Dr. Ashok Patwardhan', specialty: 'Family Medicine', experience: 25, availability: 'available', phone: '+91 98765 43211', patients: 890, email: 'dr.ashok@clinicare.com', qualification: 'MD, DNB', consultationFee: 1200 },
    { id: 12, name: 'Dr. Meera Nair', specialty: 'Family Medicine', experience: 11, availability: 'on-leave', phone: '+91 98765 43212', patients: 567, email: 'dr.meera@clinicare.com', qualification: 'MD', consultationFee: 1000 },
    
    // Internal Medicine
    { id: 13, name: 'Dr. Ramesh Chandra', specialty: 'Internal Medicine', experience: 22, availability: 'available', phone: '+91 98765 43213', patients: 723, email: 'dr.ramesh@clinicare.com', qualification: 'MD, DM', consultationFee: 2000 },
    { id: 14, name: 'Dr. Shilpa Reddy', specialty: 'Internal Medicine', experience: 13, availability: 'busy', phone: '+91 98765 43214', patients: 456, email: 'dr.shilpa@clinicare.com', qualification: 'MD, DNB', consultationFee: 1800 },
    
    // Neurology
    { id: 15, name: 'Dr. Sanjay Gupta', specialty: 'Neurology', experience: 19, availability: 'available', phone: '+91 98765 43215', patients: 678, email: 'dr.sanjay@clinicare.com', qualification: 'DM, MD', consultationFee: 2800 },
    { id: 16, name: 'Dr. Kavita Sharma', specialty: 'Neurology', experience: 8, availability: 'available', phone: '+91 98765 43216', patients: 345, email: 'dr.kavita@clinicare.com', qualification: 'DNB, MD', consultationFee: 2400 },
    
    // Obstetrics and Gynecology
    { id: 17, name: 'Dr. Seema Desai', specialty: 'Obstetrics and Gynecology', experience: 17, availability: 'available', phone: '+91 98765 43217', patients: 789, email: 'dr.seema@clinicare.com', qualification: 'MD, DNB', consultationFee: 2000 },
    { id: 18, name: 'Dr. Anjali Kulkarni', specialty: 'Obstetrics and Gynecology', experience: 10, availability: 'busy', phone: '+91 98765 43218', patients: 534, email: 'dr.anjali@clinicare.com', qualification: 'MD, DGO', consultationFee: 1800 },
    
    // Oncology
    { id: 19, name: 'Dr. Vinod Patil', specialty: 'Oncology', experience: 21, availability: 'available', phone: '+91 98765 43219', patients: 432, email: 'dr.vinod@clinicare.com', qualification: 'DM, MD', consultationFee: 3000 },
    { id: 20, name: 'Dr. Pooja Shah', specialty: 'Oncology', experience: 12, availability: 'on-leave', phone: '+91 98765 43220', patients: 298, email: 'dr.pooja@clinicare.com', qualification: 'DNB, MD', consultationFee: 2800 },
    
    // Orthopedic Surgery
    { id: 21, name: 'Dr. Ajit Tendulkar', specialty: 'Orthopedic Surgery', experience: 23, availability: 'available', phone: '+91 98765 43221', patients: 654, email: 'dr.ajit@clinicare.com', qualification: 'MS, DNB', consultationFee: 2500 },
    { id: 22, name: 'Dr. Rohit More', specialty: 'Orthopedic Surgery', experience: 9, availability: 'busy', phone: '+91 98765 43222', patients: 387, email: 'dr.rohit@clinicare.com', qualification: 'MS, DNB', consultationFee: 2200 },
    
    // Pediatrics
    { id: 23, name: 'Dr. Geeta Rao', specialty: 'Pediatrics', experience: 16, availability: 'available', phone: '+91 98765 43223', patients: 987, email: 'dr.geeta@clinicare.com', qualification: 'MD, DNB', consultationFee: 1500 },
    { id: 24, name: 'Dr. Sanjay Patil', specialty: 'Pediatrics', experience: 11, availability: 'available', phone: '+91 98765 43224', patients: 654, email: 'dr.sanjaypatil@clinicare.com', qualification: 'MD, DCH', consultationFee: 1300 },
    
    // Psychiatry
    { id: 25, name: 'Dr. Anil Kulkarni', specialty: 'Psychiatry', experience: 18, availability: 'available', phone: '+91 98765 43225', patients: 345, email: 'dr.anil@clinicare.com', qualification: 'MD, DPM', consultationFee: 2000 },
    { id: 26, name: 'Dr. Sneha Mahajan', specialty: 'Psychiatry', experience: 7, availability: 'busy', phone: '+91 98765 43226', patients: 234, email: 'dr.sneha@clinicare.com', qualification: 'MD, DNB', consultationFee: 1800 },
    
    // Radiology
    { id: 27, name: 'Dr. Nilesh Shah', specialty: 'Radiology', experience: 14, availability: 'available', phone: '+91 98765 43227', patients: 456, email: 'dr.nilesh@clinicare.com', qualification: 'MD, DMRD', consultationFee: 2200 },
    { id: 28, name: 'Dr. Rupali Deshmukh', specialty: 'Radiology', experience: 8, availability: 'on-leave', phone: '+91 98765 43228', patients: 345, email: 'dr.rupalideshmukh@clinicare.com', qualification: 'MD, DNB', consultationFee: 1900 },
    
    // Urology
    { id: 29, name: 'Dr. Prakash Kulkarni', specialty: 'Urology', experience: 20, availability: 'available', phone: '+91 98765 43229', patients: 567, email: 'dr.prakash@clinicare.com', qualification: 'MS, MCh', consultationFee: 2600 },
    { id: 30, name: 'Dr. Madhavi Joshi', specialty: 'Urology', experience: 9, availability: 'busy', phone: '+91 98765 43230', patients: 289, email: 'dr.madhavi@clinicare.com', qualification: 'MS, DNB', consultationFee: 2300 },
  ];

  // Filter doctors
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = filterSpecialty === 'all' || doctor.specialty === filterSpecialty;
    const matchesExperience = (!advancedFilters.experienceRange.min || doctor.experience >= Number(advancedFilters.experienceRange.min)) &&
                              (!advancedFilters.experienceRange.max || doctor.experience <= Number(advancedFilters.experienceRange.max));
    const matchesFee = (!advancedFilters.feeRange.min || doctor.consultationFee >= Number(advancedFilters.feeRange.min)) &&
                       (!advancedFilters.feeRange.max || doctor.consultationFee <= Number(advancedFilters.feeRange.max));
    const matchesAvailability = !advancedFilters.availability || doctor.availability === advancedFilters.availability;
    const matchesQualification = !advancedFilters.qualification || doctor.qualification?.includes(advancedFilters.qualification);

    return matchesSearch && matchesSpecialty && matchesExperience && matchesFee && matchesAvailability && matchesQualification;
  });

  // Pagination
  const totalItems = filteredDoctors.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedDoctors = filteredDoctors.slice(startIndex, startIndex + pageSize);

  // Reset to page 1 when filters change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleSpecialtyChange = (e) => {
    setFilterSpecialty(e.target.value);
    setCurrentPage(1);
  };

  const getAvailabilityBadge = (availability) => {
    const config = {
      available: 'bg-green-100 text-green-700',
      busy: 'bg-yellow-100 text-yellow-700',
      'on-leave': 'bg-red-100 text-red-700',
    };
    return <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${config[availability]}`}>
      {availability.charAt(0).toUpperCase() + availability.slice(1)}
    </span>;
  };

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Doctors</h1>
            <p className="text-gray-500 mt-1">Manage doctor profiles and schedules</p>
          </div>
          <Button icon={<UserPlus className="w-4 h-4" />} onClick={() => setShowAddDrawer(true)}>
            Add Doctor
          </Button>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search doctors..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="input pl-10"
                />
              </div>
            </div>
            <select
              value={filterSpecialty}
              onChange={handleSpecialtyChange}
              className="input w-auto"
            >
              <option value="all">All Specialties ({specialtiesList.length})</option>
              {specialtiesList.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
            <Button 
              variant="outline" 
              icon={<Filter className="w-4 h-4" />}
              onClick={() => setShowAdvancedFilters(true)}
            >
              Advanced Filters
              {Object.values(advancedFilters).some((value) => {
                if (typeof value === 'object' && value !== null) {
                  return Object.values(value).some(Boolean);
                }
                return Boolean(value);
              }) && (
                <span className="ml-2 inline-flex items-center justify-center rounded-full bg-primary-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {Object.values(advancedFilters).reduce((count, value) => {
                    if (typeof value === 'object' && value !== null) {
                      return count + Object.values(value).filter(Boolean).length;
                    }
                    return count + (value ? 1 : 0);
                  }, 0)}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedDoctors.map((doctor) => (
            <div 
              key={doctor.id} 
              className="card hover:shadow-md transition-shadow cursor-pointer" 
              onClick={() => {
                setSelectedDoctor(doctor);
                setShowProfileDrawer(true);
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                    <p className="text-sm text-primary-600">{doctor.specialty}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500">Experience</p>
                  <p className="font-medium">{doctor.experience} years</p>
                </div>
                <div>
                  <p className="text-gray-500">Qualification</p>
                  <p className="font-medium">{doctor.qualification}</p>
                </div>
                <div>
                  <p className="text-gray-500">Consultation Fee</p>
                  <p className="font-medium">₹{doctor.consultationFee}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  {getAvailabilityBadge(doctor.availability)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalItems > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            onPageSizeChange={(newSize) => {
              setPageSize(newSize);
              setCurrentPage(1);
            }}
            totalItems={totalItems}
            showPageSize={true}
            pageSizeOptions={[9, 18, 27, 36]}
            showFirstLast={true}
            showTotal={true}
          />
        )}

        {/* No results */}
        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <Stethoscope className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">No doctors found</h3>
            <p className="text-gray-400 mt-1">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Advanced Filters Modal */}
        <AdvancedFilters
          isOpen={showAdvancedFilters}
          onClose={() => setShowAdvancedFilters(false)}
          onApply={(filters) => {
            setAdvancedFilters(filters);
            setCurrentPage(1);
          }}
          onReset={() => {
            setAdvancedFilters({
              experienceRange: { min: '', max: '' },
              feeRange: { min: '', max: '' },
              availability: '',
              qualification: '',
            });
            setCurrentPage(1);
          }}
          filtersConfig={advancedFiltersConfig}
          currentFilters={advancedFilters}
          title="Advanced Doctor Filters"
        />

        {/* Doctor Profile Drawer */}
        <Drawer isOpen={showProfileDrawer} onClose={() => setShowProfileDrawer(false)} title="Doctor Profile" size="large">
          {selectedDoctor && <DoctorProfile doctor={selectedDoctor} />}
        </Drawer>

        {/* Add Doctor Drawer */}
        <Drawer isOpen={showAddDrawer} onClose={() => setShowAddDrawer(false)} title="Add New Doctor" size="large">
          <DoctorForm onSuccess={() => setShowAddDrawer(false)} />
        </Drawer>
      </div>
    </Layout>
  );
};

export default Doctors;