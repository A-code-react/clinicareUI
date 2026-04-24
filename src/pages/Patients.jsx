import { useState, useEffect, useCallback } from 'react';
import { Search, UserPlus, Filter, Users, Edit, Trash2, Eye, X, Layout, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import { patientService } from '../services/patientService';
import PatientForm from '../components/patients/PatientForm';
import PatientProfile from '../components/patients/PatientProfile';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPatients, setTotalPatients] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    admitted: 0
  });
  const [pageSize] = useState(10);

  // Fetch patients from API
  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm || undefined,
        status: filterStatus !== 'all' ? filterStatus : undefined
      };
      
      const response = await patientService.getAll(params);
      if (response.success) {
        setPatients(response.data);
        setTotalPages(response.pagination?.pages || 1);
        setTotalPatients(response.pagination?.total || 0);
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
      toast.error('Failed to load patients');
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, filterStatus]);

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await patientService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchPatients();
    fetchStats();
  }, [fetchPatients]);

  // Handle search with debounce
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (currentPage !== 1) {
        setCurrentPage(1);
      } else {
        fetchPatients();
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchTerm, filterStatus]);

  const handleViewPatient = (patient) => {
    setSelectedPatient(patient);
    setShowProfileDrawer(true);
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setShowEditDrawer(true);
  };

  const handleDeletePatient = async (patient) => {
    if (window.confirm(`Are you sure you want to delete ${patient.name}?`)) {
      try {
        const response = await patientService.delete(patient._id);
        if (response.success) {
          toast.success('Patient deleted successfully');
          fetchPatients();
          fetchStats();
        }
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete patient');
      }
    }
  };

  const handleAddSuccess = () => {
    setShowAddDrawer(false);
    fetchPatients();
    fetchStats();
    toast.success('Patient added successfully');
  };

  const handleEditSuccess = () => {
    setShowEditDrawer(false);
    setSelectedPatient(null);
    fetchPatients();
    fetchStats();
    toast.success('Patient updated successfully');
  };

  const getStatusBadge = (status) => {
    const config = {
      active: { class: 'bg-green-100 text-green-700', label: 'Active' },
      inactive: { class: 'bg-gray-100 text-gray-700', label: 'Inactive' },
      admitted: { class: 'bg-blue-100 text-blue-700', label: 'Admitted' }
    };
    const statusConfig = config[status] || config.active;
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig.class}`}>{statusConfig.label}</span>;
  };

  return (
    <div>
            <Layout>
        <div className="flex items-center justify-center h-96">
          <Loader className="w-8 h-8 animate-spin text-primary-600" />
        </div>
      </Layout>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Patients</h1>
          <p className="text-gray-500 mt-1">Manage patient records and medical history</p>
        </div>
        <button 
          onClick={() => setShowAddDrawer(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Add Patient
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Patients</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Users className="w-8 h-8 text-primary-400" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-sm">✓</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Inactive</p>
              <p className="text-2xl font-bold text-gray-600">{stats.inactive}</p>
            </div>
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-gray-600 text-sm">○</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Admitted</p>
              <p className="text-2xl font-bold text-blue-600">{stats.admitted}</p>
            </div>
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-sm">🏥</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 border mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, phone, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="admitted">Admitted</option>
          </select>
          <div className="text-sm text-gray-500 flex items-center">
            {totalPatients} patient{totalPatients !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      )}

      {/* Patients Table */}
      {!loading && (
        <>
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age/Gender</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Blood Group</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Visit</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {patients.map((patient) => (
                    <tr 
                      key={patient._id} 
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => handleViewPatient(patient)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-primary-600">
                              {patient.name?.charAt(0) || 'P'}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{patient.name}</p>
                            <p className="text-xs text-gray-500">ID: {patient._id?.slice(-6)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="space-y-1">
                          <p className="text-sm">{patient.phone}</p>
                          <p className="text-xs text-gray-500">{patient.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm">{patient.age} years</p>
                        <p className="text-xs text-gray-500">{patient.gender}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                          {patient.bloodGroup || 'N/A'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm">{patient.lastVisit || new Date(patient.createdAt).toLocaleDateString()}</p>
                      </td>
                      <td className="px-4 py-3">
                        {getStatusBadge(patient.status)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleEditPatient(patient)}
                            className="p-1 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePatient(patient)}
                            className="p-1 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
      {!loading && patients.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600">No patients found</h3>
          <p className="text-gray-400 mt-1">Try adjusting your search or add a new patient</p>
        </div>
      )}

      {/* Add Patient Drawer */}
      {showAddDrawer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Add New Patient</h2>
              <button onClick={() => setShowAddDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <PatientForm 
                onSuccess={handleAddSuccess} 
                onCancel={() => setShowAddDrawer(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Patient Drawer */}
      {showEditDrawer && selectedPatient && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Edit Patient</h2>
              <button onClick={() => setShowEditDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <PatientForm 
                patient={selectedPatient}
                onSuccess={handleEditSuccess} 
                onCancel={() => setShowEditDrawer(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* View Profile Drawer */}
      {showProfileDrawer && selectedPatient && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Patient Profile</h2>
              <button onClick={() => setShowProfileDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <PatientProfile patient={selectedPatient} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Patients;