import { useState, useEffect, useCallback } from 'react';
import { FileText, Plus, Search, Filter, Eye, Edit, Trash2, Printer, X, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { prescriptionService } from '../services/prescriptionService';
import PrescriptionForm from '../components/prescriptions/PrescriptionForm';
import PrescriptionDetails from '../components/prescriptions/PrescriptionDetails';

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDoctor, setFilterDoctor] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPrescriptions, setTotalPrescriptions] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    today: 0
  });
  const [pageSize] = useState(10);
  
  // Sorting state
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // Drawer states
  const [showCreateDrawer, setShowCreateDrawer] = useState(false);
  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [showViewDrawer, setShowViewDrawer] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [doctors, setDoctors] = useState([]);

  // Fetch prescriptions from API
  const fetchPrescriptions = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm || undefined,
        doctorId: filterDoctor !== 'all' ? filterDoctor : undefined,
        sortBy: sortField,
        sortOrder: sortOrder
      };
      
      const response = await prescriptionService.getAll(params);
      if (response.success) {
        setPrescriptions(response.data);
        setTotalPages(response.pagination?.pages || 1);
        setTotalPrescriptions(response.pagination?.total || 0);
      }
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, filterDoctor, sortField, sortOrder]);

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await prescriptionService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
    fetchStats();
  }, [fetchPrescriptions]);

  // Handle search with debounce
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (currentPage !== 1) {
        setCurrentPage(1);
      } else {
        fetchPrescriptions();
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchTerm, filterDoctor, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const getSortIcon = (field) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3 h-3 ml-1 inline" />;
    }
    return sortOrder === 'asc' ? 
      <ArrowUp className="w-3 h-3 ml-1 inline" /> : 
      <ArrowDown className="w-3 h-3 ml-1 inline" />;
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this prescription?')) {
      await prescriptionService.delete(id);
      fetchPrescriptions();
      fetchStats();
    }
  };

  const handleCreateSuccess = () => {
    setShowCreateDrawer(false);
    fetchPrescriptions();
    fetchStats();
  };

  const handleEditSuccess = () => {
    setShowEditDrawer(false);
    setSelectedPrescription(null);
    fetchPrescriptions();
    fetchStats();
  };

  const handlePrint = (prescription) => {
    // Create print window
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Prescription - ${prescription.prescriptionNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 30px; }
            .clinic-name { font-size: 24px; font-weight: bold; color: #2563eb; }
            .prescription-number { color: #666; margin-top: 5px; }
            .info-section { margin-bottom: 20px; }
            .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
            .medicine-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .medicine-table th, .medicine-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            .medicine-table th { background-color: #f3f4f6; }
            .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="clinic-name">ClinicCare</div>
            <div class="prescription-number">Prescription: ${prescription.prescriptionNumber}</div>
          </div>
          <div class="info-section">
            <div class="info-grid">
              <div><strong>Patient:</strong> ${prescription.patientId?.name}</div>
              <div><strong>Doctor:</strong> ${prescription.doctorId?.name}</div>
              <div><strong>Date:</strong> ${new Date(prescription.createdAt).toLocaleDateString()}</div>
              <div><strong>Diagnosis:</strong> ${prescription.diagnosis}</div>
            </div>
          </div>
          <table class="medicine-table">
            <thead>
              <tr><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th><th>Instructions</th></tr>
            </thead>
            <tbody>
              ${prescription.medicines.map(med => `
                <tr>
                  <td>${med.name}</td>
                  <td>${med.dosage}</td>
                  <td>${med.frequency}</td>
                  <td>${med.duration}</td>
                  <td>${med.instructions || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="footer">
            <p>This is a computer-generated prescription. Valid with doctor's signature.</p>
            <p>Follow-up Date: ${new Date(prescription.followUpDate).toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
    toast.success('Print dialog opened');
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Prescriptions</h1>
          <p className="text-gray-500 mt-1">Manage patient prescriptions and medications</p>
        </div>
        <button 
          onClick={() => setShowCreateDrawer(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Prescription
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <p className="text-sm text-gray-500">Total Prescriptions</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <p className="text-sm text-gray-500">Active</p>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <p className="text-sm text-gray-500">Today's Prescriptions</p>
          <p className="text-2xl font-bold text-blue-600">{stats.today}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border">
          <p className="text-sm text-gray-500">Inactive</p>
          <p className="text-2xl font-bold text-gray-600">{stats.inactive}</p>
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
                placeholder="Search by patient or prescription number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="text-sm text-gray-500 flex items-center">
            {totalPrescriptions} prescription{totalPrescriptions !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {/* Prescriptions Table */}
      {loading ? (
        <div className="bg-white rounded-xl shadow-sm border p-12">
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        </div>
      ) : prescriptions.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600">No prescriptions found</h3>
          <p className="text-gray-400 mt-1">Create a new prescription to get started</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th 
                      onClick={() => handleSort('prescriptionNumber')}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                    >
                      Prescription # {getSortIcon('prescriptionNumber')}
                    </th>
                    <th 
                      onClick={() => handleSort('patientId.name')}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                    >
                      Patient {getSortIcon('patientId.name')}
                    </th>
                    <th 
                      onClick={() => handleSort('doctorId.name')}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                    >
                      Doctor {getSortIcon('doctorId.name')}
                    </th>
                    <th 
                      onClick={() => handleSort('diagnosis')}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                    >
                      Diagnosis {getSortIcon('diagnosis')}
                    </th>
                    <th 
                      onClick={() => handleSort('createdAt')}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                    >
                      Date {getSortIcon('createdAt')}
                    </th>
                    <th 
                      onClick={() => handleSort('followUpDate')}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                    >
                      Follow-up {getSortIcon('followUpDate')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Medicines</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {prescriptions.map((pres) => (
                    <tr key={pres._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm font-medium text-primary-600">
                          {pres.prescriptionNumber}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-gray-800">{pres.patientId?.name}</p>
                          <p className="text-xs text-gray-400">ID: {pres.patientId?._id?.slice(-6)}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-gray-800">{pres.doctorId?.name}</p>
                          <p className="text-xs text-gray-400">{pres.doctorId?.specialty}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm">{pres.diagnosis?.substring(0, 40)}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm">{new Date(pres.createdAt).toLocaleDateString()}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm">{new Date(pres.followUpDate).toLocaleDateString()}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                          {pres.medicines?.length || 0} medicine(s)
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedPrescription(pres);
                              setShowViewDrawer(true);
                            }}
                            className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedPrescription(pres);
                              setShowEditDrawer(true);
                            }}
                            className="p-1 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handlePrint(pres)}
                            className="p-1 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
                            title="Print"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(pres._id)}
                            className="p-1 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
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
            <div className="flex justify-center gap-2 mt-4">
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

      {/* Create Prescription Drawer */}
      {showCreateDrawer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-3xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white">
              <h2 className="text-xl font-semibold">Create New Prescription</h2>
              <button onClick={() => setShowCreateDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <PrescriptionForm 
                onSuccess={handleCreateSuccess}
                onCancel={() => setShowCreateDrawer(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Prescription Drawer */}
      {showEditDrawer && selectedPrescription && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-3xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white">
              <h2 className="text-xl font-semibold">Edit Prescription</h2>
              <button onClick={() => setShowEditDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <PrescriptionForm 
                prescription={selectedPrescription}
                onSuccess={handleEditSuccess}
                onCancel={() => setShowEditDrawer(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* View Prescription Drawer */}
      {showViewDrawer && selectedPrescription && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white">
              <h2 className="text-xl font-semibold">Prescription Details</h2>
              <button onClick={() => setShowViewDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <PrescriptionDetails 
                prescription={selectedPrescription}
                onClose={() => setShowViewDrawer(false)}
                onPrint={handlePrint}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prescriptions;