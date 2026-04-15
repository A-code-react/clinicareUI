import { useState, useMemo } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Drawer from '../components/common/Drawer';
import PatientProfile from '../components/patients/PatientProfile';
import PatientForm from '../components/patients/PatientForm';
import Pagination from '../components/common/Pagination';
import { Search, Filter, UserPlus, Eye, Edit, Trash2, User, Phone, Calendar } from 'lucide-react';

const Patients = ({ userRole = 'admin' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const patients = [
    { id: 1, name: 'John Doe', age: 45, gender: 'Male', phone: '+91 98765 43210', lastVisit: '2024-01-15', status: 'active' },
    { id: 2, name: 'Sarah Smith', age: 32, gender: 'Female', phone: '+91 98765 43211', lastVisit: '2024-01-14', status: 'active' },
    { id: 3, name: 'Mike Johnson', age: 28, gender: 'Male', phone: '+91 98765 43212', lastVisit: '2024-01-13', status: 'inactive' },
    { id: 4, name: 'Emma Wilson', age: 35, gender: 'Female', phone: '+91 98765 43213', lastVisit: '2024-01-12', status: 'active' },
    { id: 5, name: 'Robert Brown', age: 52, gender: 'Male', phone: '+91 98765 43214', lastVisit: '2024-01-11', status: 'active' },
    { id: 6, name: 'Lisa Anderson', age: 29, gender: 'Female', phone: '+91 98765 43215', lastVisit: '2024-01-10', status: 'inactive' },
    { id: 7, name: 'David Lee', age: 41, gender: 'Male', phone: '+91 98765 43216', lastVisit: '2024-01-09', status: 'active' },
    { id: 8, name: 'Maria Garcia', age: 38, gender: 'Female', phone: '+91 98765 43217', lastVisit: '2024-01-08', status: 'active' },
    { id: 9, name: 'James Wilson', age: 55, gender: 'Male', phone: '+91 98765 43218', lastVisit: '2024-01-07', status: 'inactive' },
    { id: 10, name: 'Patricia Brown', age: 47, gender: 'Female', phone: '+91 98765 43219', lastVisit: '2024-01-06', status: 'active' },
    { id: 11, name: 'Michael Chen', age: 33, gender: 'Male', phone: '+91 98765 43220', lastVisit: '2024-01-05', status: 'active' },
    { id: 12, name: 'Jennifer Taylor', age: 26, gender: 'Female', phone: '+91 98765 43221', lastVisit: '2024-01-04', status: 'active' },
  ];

  // Filter patients
  const filteredPatients = useMemo(() => {
    return patients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterStatus === 'all' || patient.status === filterStatus)
    );
  }, [patients, searchTerm, filterStatus]);

  // Pagination
  const totalItems = filteredPatients.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedPatients = filteredPatients.slice(startIndex, startIndex + pageSize);

  // Reset to page 1 when filters change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (e) => {
    setFilterStatus(e.target.value);
    setCurrentPage(1);
  };

  const handleViewPatient = (patient) => {
    setSelectedPatient(patient);
    setShowProfileDrawer(true);
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setShowAddDrawer(true);
  };

  const handleDeletePatient = (patient) => {
    if (window.confirm(`Delete ${patient.name}?`)) {
      // Delete logic here
      console.log('Delete:', patient);
    }
  };

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Patients</h1>
            <p className="text-gray-500 mt-1">Manage patient records and medical history</p>
          </div>
          <Button icon={<UserPlus className="w-4 h-4" />} onClick={() => setShowAddDrawer(true)}>
            Add Patient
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
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="input pl-10"
                />
              </div>
            </div>
            <select 
              value={filterStatus} 
              onChange={handleStatusChange}
              className="input w-auto"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <Button variant="outline" icon={<Filter className="w-4 h-4" />}>
              Filters
            </Button>
          </div>
        </div>

        {/* Patients Table */}
        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Visit</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {paginatedPatients.map((patient) => (
                <tr 
                  key={patient.id} 
                  onClick={() => handleViewPatient(patient)}
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{patient.name}</p>
                        <p className="text-xs text-gray-500">ID: {patient.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="w-3 h-3 text-gray-400" />
                        <span>{patient.phone}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <span>{patient.age} yrs</span>
                        <span>•</span>
                        <span>{patient.gender}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span>{patient.lastVisit}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      patient.status === 'active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditPatient(patient);
                        }}
                        className="p-1 hover:bg-gray-100 rounded"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-gray-500" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeletePatient(patient);
                        }}
                        className="p-1 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
            pageSizeOptions={[5, 10, 25, 50]}
            showFirstLast={true}
            showTotal={true}
          />
        )}

        {/* No results */}
        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">No patients found</h3>
            <p className="text-gray-400 mt-1">Try adjusting your search or add a new patient</p>
          </div>
        )}

        {/* Patient Profile Drawer */}
        <Drawer 
          isOpen={showProfileDrawer} 
          onClose={() => setShowProfileDrawer(false)}
          title="Patient Profile"
        >
          {selectedPatient && <PatientProfile patient={selectedPatient} />}
        </Drawer>

        {/* Add Patient Drawer */}
        <Drawer 
          isOpen={showAddDrawer} 
          onClose={() => {
            setShowAddDrawer(false);
            setSelectedPatient(null);
          }}
          title={selectedPatient ? "Edit Patient" : "Add New Patient"}
        >
          <PatientForm 
            patient={selectedPatient}
            onSuccess={() => {
              setShowAddDrawer(false);
              setSelectedPatient(null);
            }} 
          />
        </Drawer>
      </div>
    </Layout>
  );
};

export default Patients;