import { useState, useEffect, useCallback } from 'react';
import { Search, UserPlus, Filter, Stethoscope, Edit, Trash2, Eye, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { doctorService } from '../services/doctorService';
import DoctorForm from '../components/doctors/DoctorForm';
import DoctorProfile from '../components/doctors/DoctorProfile';
import Layout from '../components/layout/Layout';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialty, setFilterSpecialty] = useState('all');
  const [specialties, setSpecialties] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [pageSize] = useState(12);

  // Fetch doctors from API
  const fetchDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm || undefined,
        specialty: filterSpecialty !== 'all' ? filterSpecialty : undefined
      };
      
      const response = await doctorService.getAll(params);
      if (response.success) {
        setDoctors(response.data);
        setTotalPages(response.pagination?.pages || 1);
        setTotalDoctors(response.pagination?.total || 0);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
      toast.error('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, filterSpecialty]);

  // Fetch specialties
  const fetchSpecialties = async () => {
    try {
      const response = await doctorService.getSpecialties();
      if (response.success) {
        setSpecialties(response.data);
      }
    } catch (error) {
      console.error('Error fetching specialties:', error);
    }
  };

  useEffect(() => {
    fetchDoctors();
    fetchSpecialties();
  }, [fetchDoctors]);

  // Handle search with debounce
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (currentPage !== 1) {
        setCurrentPage(1);
      } else {
        fetchDoctors();
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchTerm, filterSpecialty]);

  const handleViewDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setShowProfileDrawer(true);
  };

  const handleEditDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setShowEditDrawer(true);
  };

  const handleDeleteDoctor = async (doctor) => {
    if (window.confirm(`Are you sure you want to delete ${doctor.name}?`)) {
      try {
        const response = await doctorService.delete(doctor._id);
        if (response.success) {
          toast.success('Doctor deleted successfully');
          fetchDoctors();
        }
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete doctor');
      }
    }
  };

  const handleAddSuccess = () => {
    setShowAddDrawer(false);
    fetchDoctors();
    toast.success('Doctor added successfully');
  };

  const handleEditSuccess = () => {
    setShowEditDrawer(false);
    setSelectedDoctor(null);
    fetchDoctors();
    toast.success('Doctor updated successfully');
  };

  const getAvailabilityBadge = (availability) => {
    const config = {
      available: { class: 'bg-green-100 text-green-700', label: 'Available' },
      busy: { class: 'bg-yellow-100 text-yellow-700', label: 'Busy' },
      'on-leave': { class: 'bg-red-100 text-red-700', label: 'On Leave' }
    };
    const status = config[availability] || config.available;
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.class}`}>{status.label}</span>;
  };

  return (
    <Layout>
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Doctors</h1>
          <p className="text-gray-500 mt-1">Manage doctor profiles and schedules</p>
        </div>
        <button 
          onClick={() => setShowAddDrawer(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Add Doctor
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 border mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <select
            value={filterSpecialty}
            onChange={(e) => setFilterSpecialty(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Specialties</option>
            {specialties.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
          <div className="text-sm text-gray-500 flex items-center">
            {totalDoctors} doctor{totalDoctors !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      )}

      {/* Doctors Grid */}
      {!loading && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {doctors.map((doctor) => (
              <div 
                key={doctor._id} 
                className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleViewDoctor(doctor)}
              >
                <div className="p-4">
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
                    {getAvailabilityBadge(doctor.availability)}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500">Experience</p>
                      <p className="font-medium">{doctor.experience} years</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Fee</p>
                      <p className="font-medium">₹{doctor.consultationFee}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Patients</p>
                      <p className="font-medium">{doctor.patientsCount || 0}+</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Qualification</p>
                      <p className="font-medium text-xs truncate">{doctor.qualification}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t flex justify-end gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditDoctor(doctor);
                      }}
                      className="p-1.5 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteDoctor(doctor);
                      }}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* No Results */}
      {!loading && doctors.length === 0 && (
        <div className="text-center py-12">
          <Stethoscope className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600">No doctors found</h3>
          <p className="text-gray-400 mt-1">Try adjusting your search or add a new doctor</p>
        </div>
      )}

      {/* Add Doctor Drawer */}
      {showAddDrawer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Add New Doctor</h2>
              <button onClick={() => setShowAddDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <DoctorForm 
                onSuccess={handleAddSuccess} 
                onCancel={() => setShowAddDrawer(false)}
                specialties={specialties}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Doctor Drawer */}
      {showEditDrawer && selectedDoctor && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Edit Doctor</h2>
              <button onClick={() => setShowEditDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <DoctorForm 
                doctor={selectedDoctor}
                onSuccess={handleEditSuccess} 
                onCancel={() => setShowEditDrawer(false)}
                specialties={specialties}
              />
            </div>
          </div>
        </div>
      )}

      {/* View Profile Drawer */}
      {showProfileDrawer && selectedDoctor && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Doctor Profile</h2>
              <button onClick={() => setShowProfileDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <DoctorProfile doctor={selectedDoctor} />
            </div>
          </div>
        </div>
      )}
    </div>
    </Layout>
  );
};

export default Doctors;