import { useState, useMemo } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import Invoice from '../components/billing/Invoice';
import { Search, Download, Eye, Filter, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const Billing = ({ userRole = 'admin' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showInvoice, setShowInvoice] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Comprehensive invoices data
  const [invoices, setInvoices] = useState([
    { 
      id: 'INV-001', 
      patient: 'John Doe', 
      patientId: 'P001',
      doctor: 'Dr. Sarah Smith',
      date: '2024-01-15', 
      time: '10:30 AM',
      amount: 2500, 
      status: 'paid',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'Complete Blood Count', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'Medicine - Paracetamol', quantity: 10, unitPrice: 15, total: 150 },
        { description: 'X-Ray Chest', quantity: 1, unitPrice: 450, total: 450 }
      ],
      paymentMethod: 'Card',
      paymentDate: '2024-01-15',
      doctorSignature: 'Dr. Sarah Smith',
      patientSignature: 'John Doe'
    },
    { 
      id: 'INV-002', 
      patient: 'Emma Wilson', 
      patientId: 'P002',
      doctor: 'Dr. Mike Johnson',
      date: '2024-01-14', 
      time: '11:00 AM',
      amount: 1800, 
      status: 'pending',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'Lipid Profile', quantity: 1, unitPrice: 800, total: 800 },
        { description: 'ECG', quantity: 1, unitPrice: 350, total: 350 }
      ],
      paymentMethod: '',
      paymentDate: '',
      doctorSignature: 'Dr. Mike Johnson',
      patientSignature: ''
    },
    { 
      id: 'INV-003', 
      patient: 'Robert Brown', 
      patientId: 'P003',
      doctor: 'Dr. Lisa Brown',
      date: '2024-01-13', 
      time: '02:00 PM',
      amount: 3200, 
      status: 'paid',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'Liver Function Test', quantity: 1, unitPrice: 600, total: 600 },
        { description: 'Thyroid Profile', quantity: 1, unitPrice: 750, total: 750 },
        { description: 'Vitamin D Test', quantity: 1, unitPrice: 1200, total: 1200 }
      ],
      paymentMethod: 'Cash',
      paymentDate: '2024-01-13',
      doctorSignature: 'Dr. Lisa Brown',
      patientSignature: 'Robert Brown'
    },
    { 
      id: 'INV-004', 
      patient: 'Lisa Anderson', 
      patientId: 'P004',
      doctor: 'Dr. Sarah Smith',
      date: '2024-01-12', 
      time: '09:30 AM',
      amount: 1500, 
      status: 'overdue',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'Urine Routine', quantity: 1, unitPrice: 250, total: 250 },
        { description: 'Medicine - Antibiotics', quantity: 1, unitPrice: 750, total: 750 }
      ],
      paymentMethod: '',
      paymentDate: '',
      doctorSignature: 'Dr. Sarah Smith',
      patientSignature: ''
    },
    { 
      id: 'INV-005', 
      patient: 'David Lee', 
      patientId: 'P005',
      doctor: 'Dr. Mike Johnson',
      date: '2024-01-11', 
      time: '03:00 PM',
      amount: 4200, 
      status: 'paid',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'MRI Brain', quantity: 1, unitPrice: 3500, total: 3500 },
        { description: 'Medicine - Painkillers', quantity: 1, unitPrice: 200, total: 200 }
      ],
      paymentMethod: 'Insurance',
      paymentDate: '2024-01-11',
      doctorSignature: 'Dr. Mike Johnson',
      patientSignature: 'David Lee'
    },
    { 
      id: 'INV-006', 
      patient: 'Maria Garcia', 
      patientId: 'P006',
      doctor: 'Dr. Lisa Brown',
      date: '2024-01-10', 
      time: '11:30 AM',
      amount: 980, 
      status: 'pending',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'Hemoglobin Test', quantity: 1, unitPrice: 150, total: 150 },
        { description: 'Vitamin B12 Test', quantity: 1, unitPrice: 330, total: 330 }
      ],
      paymentMethod: '',
      paymentDate: '',
      doctorSignature: 'Dr. Lisa Brown',
      patientSignature: ''
    },
    { 
      id: 'INV-007', 
      patient: 'James Wilson', 
      patientId: 'P007',
      doctor: 'Dr. Sarah Smith',
      date: '2024-01-09', 
      time: '10:00 AM',
      amount: 5600, 
      status: 'paid',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: '2D Echo', quantity: 1, unitPrice: 1800, total: 1800 },
        { description: 'ECG', quantity: 1, unitPrice: 350, total: 350 },
        { description: 'Stress Test', quantity: 1, unitPrice: 2950, total: 2950 }
      ],
      paymentMethod: 'Card',
      paymentDate: '2024-01-09',
      doctorSignature: 'Dr. Sarah Smith',
      patientSignature: 'James Wilson'
    },
    { 
      id: 'INV-008', 
      patient: 'Patricia Brown', 
      patientId: 'P008',
      doctor: 'Dr. Mike Johnson',
      date: '2024-01-08', 
      time: '02:30 PM',
      amount: 2100, 
      status: 'overdue',
      items: [
        { description: 'Consultation Fee', quantity: 1, unitPrice: 500, total: 500 },
        { description: 'KFT', quantity: 1, unitPrice: 550, total: 550 },
        { description: 'Ultrasound Abdomen', quantity: 1, unitPrice: 1050, total: 1050 }
      ],
      paymentMethod: '',
      paymentDate: '',
      doctorSignature: 'Dr. Mike Johnson',
      patientSignature: ''
    }
  ]);

  // Filter invoices
  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv =>
      (inv.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
       inv.patient.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === 'all' || inv.status === filterStatus)
    );
  }, [invoices, searchTerm, filterStatus]);

  // Pagination
  const totalItems = filteredInvoices.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedInvoices = filteredInvoices.slice(startIndex, startIndex + pageSize);

  // Summary calculations
  const summary = {
    totalRevenue: invoices.reduce((sum, inv) => sum + inv.amount, 0),
    pendingAmount: invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0),
    thisMonthAmount: invoices.filter(inv => {
      const invDate = new Date(inv.date);
      const now = new Date();
      return invDate.getMonth() === now.getMonth() && invDate.getFullYear() === now.getFullYear();
    }).reduce((sum, inv) => sum + inv.amount, 0),
    overdueAmount: invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0),
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (e) => {
    setFilterStatus(e.target.value);
    setCurrentPage(1);
  };

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setShowInvoice(true);
  };

  const handleDownloadInvoice = (invoice) => {
    // In real app, this would generate PDF
    toast.success(`Downloading ${invoice.id}`);
    console.log('Downloading invoice:', invoice);
  };

  const handlePayNow = (invoiceId) => {
    toast.success(`Processing payment for ${invoiceId}`);
    // Update invoice status after payment
    setInvoices(invoices.map(inv => 
      inv.id === invoiceId ? { ...inv, status: 'paid', paymentDate: new Date().toISOString().split('T')[0] } : inv
    ));
  };

  const getStatusBadge = (status) => {
    const badges = {
      paid: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      overdue: 'bg-red-100 text-red-700',
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${badges[status]}`}>{status}</span>;
  };

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Billing & Payments</h1>
            <p className="text-gray-500 mt-1">Manage invoices and payments</p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />}>
            New Invoice
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold">₹{summary.totalRevenue.toLocaleString()}</p>
            <p className="text-xs text-green-600 mt-1">+18% from last month</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-500">Pending Payments</p>
            <p className="text-2xl font-bold">₹{summary.pendingAmount.toLocaleString()}</p>
            <p className="text-xs text-yellow-600 mt-1">{invoices.filter(i => i.status === 'pending').length} invoices pending</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-500">This Month</p>
            <p className="text-2xl font-bold">₹{summary.thisMonthAmount.toLocaleString()}</p>
            <p className="text-xs text-green-600 mt-1">+5% from target</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-500">Overdue</p>
            <p className="text-2xl font-bold">₹{summary.overdueAmount.toLocaleString()}</p>
            <p className="text-xs text-red-600 mt-1">{invoices.filter(i => i.status === 'overdue').length} invoice overdue</p>
          </div>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by invoice ID or patient name..."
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
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="card overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Invoice ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Patient</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Doctor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {paginatedInvoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium">{invoice.id}</td>
                  <td className="px-4 py-3 text-sm">{invoice.patient}</td>
                  <td className="px-4 py-3 text-sm">{invoice.doctor}</td>
                  <td className="px-4 py-3 text-sm">{invoice.date}</td>
                  <td className="px-4 py-3 text-sm font-medium">₹{invoice.amount.toLocaleString()}</td>
                  <td className="px-4 py-3">{getStatusBadge(invoice.status)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewInvoice(invoice)}
                        className="p-1 hover:bg-gray-100 rounded"
                        title="View Invoice"
                      >
                        <Eye className="w-4 h-4 text-blue-500" />
                      </button>
                      <button
                        onClick={() => handleDownloadInvoice(invoice)}
                        className="p-1 hover:bg-gray-100 rounded"
                        title="Download PDF"
                      >
                        <Download className="w-4 h-4 text-green-500" />
                      </button>
                      {invoice.status !== 'paid' && (
                        <Button 
                          size="sm" 
                          className="text-xs" 
                          onClick={() => handlePayNow(invoice.id)}
                        >
                          Pay Now
                        </Button>
                      )}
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
        {filteredInvoices.length === 0 && (
          <div className="text-center py-12">
            <Download className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">No invoices found</h3>
            <p className="text-gray-400 mt-1">Try adjusting your search or create a new invoice</p>
          </div>
        )}
      </div>

      {/* Invoice Modal */}
      {showInvoice && selectedInvoice && (
        <Invoice 
          invoice={selectedInvoice} 
          onClose={() => setShowInvoice(false)} 
        />
      )}
    </Layout>
  );
};

export default Billing;