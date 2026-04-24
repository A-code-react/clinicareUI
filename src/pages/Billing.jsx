import { useState, useEffect, useCallback } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import Invoice from '../components/billing/Invoice';
import CreateInvoice from '../components/billing/CreateInvoice';
import { Search, Download, Eye, Filter, Plus, Loader, TrendingUp, TrendingDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { billingService } from '../services/billingService';
import { useAuth } from '../context/AuthContext';

const Billing = () => {
  const { user } = useAuth();
  const userRole = user?.role;
  const canCreateInvoice = ['admin', 'receptionist'].includes(userRole);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showInvoice, setShowInvoice] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    pendingAmount: 0,
    thisMonthAmount: 0,
    overdueAmount: 0,
    revenueChange: 0,
    pendingChange: 0,
    overdueChange: 0,
    isPositiveRevenue: true,
    isPositivePending: true,
    isPositiveOverdue: true
  });
  const [pagination, setPagination] = useState({
    total: 0,
    pages: 1,
    page: 1,
    limit: 10
  });

  // Fetch invoices from API
  const fetchInvoices = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm || undefined,
        status: filterStatus !== 'all' ? filterStatus : undefined
      };
      
      const response = await billingService.getInvoices(params);
      if (response.success) {
        setInvoices(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error('Error fetching invoices:', error);
      toast.error('Failed to load invoices');
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, filterStatus]);

  // Fetch billing stats
  const fetchStats = async () => {
    try {
      const response = await billingService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchInvoices();
    fetchStats();
  }, [fetchInvoices]);

  // Reset to page 1 when filters change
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

  const handlePayNow = async (invoiceId) => {
    try {
      const response = await billingService.processPayment(invoiceId, { paymentMethod: 'card' });
      if (response.success) {
        toast.success('Payment processed successfully');
        fetchInvoices();
        fetchStats();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Payment failed');
    }
  };

  const handleInvoiceUpdate = (updatedInvoice) => {
    setInvoices(prevInvoices => 
      prevInvoices.map(inv => 
        inv._id === updatedInvoice._id ? updatedInvoice : inv
      )
    );
    fetchStats();
  };

  const getStatusBadge = (status) => {
    const badges = {
      paid: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      overdue: 'bg-red-100 text-red-700',
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${badges[status] || badges.pending}`}>{status}</span>;
  };

  // Helper function to render percentage change
  const renderPercentageChange = (change, isPositive) => {
    const isGood = (isPositive && change >= 0) || (!isPositive && change <= 0);
    const colorClass = isGood ? 'text-green-600' : 'text-red-600';
    const icon = change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />;
    const sign = change > 0 ? '+' : '';
    
    return (
      <p className={`text-xs ${colorClass} mt-1 flex items-center gap-1`}>
        {icon} {sign}{change}% from last month
      </p>
    );
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Billing & Payments</h1>
            <p className="text-gray-500 mt-1">Manage invoices and payments</p>
          </div>
          {canCreateInvoice && (
            <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowCreateModal(true)}>
              New Invoice
            </Button>
          )}
        </div>

        {/* Summary Cards with Dynamic Percentages */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Total Revenue Card */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
            {renderPercentageChange(stats.revenueChange, true)}
          </div>

          {/* Pending Payments Card */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <p className="text-sm text-gray-500">Pending Payments</p>
            <p className="text-2xl font-bold">₹{stats.pendingAmount.toLocaleString()}</p>
            {renderPercentageChange(stats.pendingChange, false)}
          </div>

          {/* This Month Card */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <p className="text-sm text-gray-500">This Month</p>
            <p className="text-2xl font-bold">₹{stats.thisMonthAmount.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Current month revenue</p>
          </div>

          {/* Overdue Card */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <p className="text-sm text-gray-500">Overdue</p>
            <p className="text-2xl font-bold">₹{stats.overdueAmount.toLocaleString()}</p>
            {renderPercentageChange(stats.overdueChange, false)}
          </div>
        </div>

        {/* Rest of your Billing component remains the same... */}
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by invoice ID or patient name..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <select
              value={filterStatus}
              onChange={handleStatusChange}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-12">
            <Loader className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        )}

        {/* Invoices Table */}
        {!loading && (
          <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {invoices.map((invoice) => (
                  <tr key={invoice._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">{invoice.invoiceNumber}</td>
                    <td className="px-4 py-3 text-sm">{invoice.patientName}</td>
                    <td className="px-4 py-3 text-sm">{invoice.doctorName}</td>
                    <td className="px-4 py-3 text-sm">{new Date(invoice.invoiceDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-sm font-medium">₹{invoice.total.toLocaleString()}</td>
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
                        {invoice.status !== 'paid' && canCreateInvoice && (
                          <Button 
                            size="sm" 
                            className="text-xs" 
                            onClick={() => handlePayNow(invoice._id)}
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
        )}

        {/* Pagination */}
        {!loading && invoices.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={pagination.pages || 1}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            onPageSizeChange={(newSize) => {
              setPageSize(newSize);
              setCurrentPage(1);
            }}
            totalItems={pagination.total || 0}
            showPageSize={true}
            pageSizeOptions={[5, 10, 25, 50]}
            showFirstLast={true}
            showTotal={true}
          />
        )}

        {/* No results */}
        {!loading && invoices.length === 0 && (
          <div className="text-center py-12">
            <Download className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">No invoices found</h3>
            <p className="text-gray-400 mt-1">Try adjusting your search or create a new invoice</p>
            {canCreateInvoice && (
              <Button className="mt-4" onClick={() => setShowCreateModal(true)}>
                Create First Invoice
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Create Invoice Modal */}
      {showCreateModal && (
        <CreateInvoice
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            fetchInvoices();
            fetchStats();
          }}
        />
      )}

      {/* Invoice View Modal */}
      {showInvoice && selectedInvoice && (
        <Invoice 
          invoice={selectedInvoice} 
          onClose={() => setShowInvoice(false)}
          onUpdate={handleInvoiceUpdate}
        />
      )}
    </Layout>
  );
};

export default Billing;