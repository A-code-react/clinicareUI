import { useState } from 'react';
import { X, Printer, Download, CheckCircle, Edit, Save, Plus, Trash2 } from 'lucide-react';
import Button from '../common/Button';
import toast from 'react-hot-toast';
import { billingService } from '../../services/billingService';

const Invoice = ({ invoice, onClose, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editedInvoice, setEditedInvoice] = useState({
    items: [...(invoice.items || [])],
    discount: invoice.discount || 0,
    notes: invoice.notes || ''
  });

  // Calculate totals
  const subtotal = editedInvoice.items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.18;
  const total = subtotal + tax - editedInvoice.discount;

  const handleAddItem = () => {
    setEditedInvoice({
      ...editedInvoice,
      items: [
        ...editedInvoice.items,
        { description: '', quantity: 1, unitPrice: 0, total: 0 }
      ]
    });
  };

  const handleRemoveItem = (index) => {
    const newItems = editedInvoice.items.filter((_, i) => i !== index);
    setEditedInvoice({ ...editedInvoice, items: newItems });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...editedInvoice.items];
    newItems[index][field] = value;
    newItems[index].total = newItems[index].quantity * newItems[index].unitPrice;
    setEditedInvoice({ ...editedInvoice, items: newItems });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await billingService.updateInvoice(invoice._id, {
        items: editedInvoice.items,
        discount: editedInvoice.discount,
        notes: editedInvoice.notes
      });
      
      if (response.success) {
        toast.success('Invoice updated successfully');
        setIsEditing(false);
        if (onUpdate) onUpdate(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update invoice');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
    toast.success('Preparing print...');
  };

  const handleMarkAsPaid = async () => {
    setLoading(true);
    try {
      const response = await billingService.processPayment(invoice._id, { paymentMethod: 'card' });
      if (response.success) {
        toast.success(`Invoice ${invoice.invoiceNumber} marked as paid`);
        if (onUpdate) onUpdate(response.data);
        onClose();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:p-0">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto print:max-h-none print:overflow-visible">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b print:hidden">
          <h2 className="text-xl font-bold">Invoice Details</h2>
          <div className="flex gap-2">
            {invoice.status !== 'paid' && !isEditing && (
              <Button 
                variant="outline" 
                size="sm" 
                icon={<Edit className="w-4 h-4" />}
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
            )}
            {isEditing && (
              <>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button 
                  size="sm" 
                  icon={<Save className="w-4 h-4" />}
                  onClick={handleSave}
                  loading={loading}
                >
                  Save Changes
                </Button>
              </>
            )}
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Content */}
        <div className="p-6 space-y-6 print:p-4">
          {/* Clinic Header - Same as before */}
          <div className="text-center border-b pb-4">
            <h3 className="text-3xl font-bold text-primary-600">ClinicCare</h3>
            <p className="text-gray-500">123 Healthcare Ave, Medical District, Mumbai - 400001</p>
            <p className="text-gray-500">Phone: +91 98765 43210 | Email: info@clinicare.com</p>
            <p className="text-gray-500">GST: 27AAACC1234D1Z</p>
          </div>

          {/* Invoice Title */}
          <div className="text-center">
            <h1 className="text-2xl font-bold">TAX INVOICE</h1>
            <p className="text-gray-500">Original for Recipient</p>
          </div>

          {/* Invoice Info & Patient Details */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <p><strong>Invoice No:</strong> {invoice.invoiceNumber}</p>
              <p><strong>Invoice Date:</strong> {new Date(invoice.invoiceDate).toLocaleDateString()}</p>
              <p><strong>Invoice Time:</strong> {invoice.invoiceTime}</p>
              <p><strong>Due Date:</strong> {new Date(invoice.dueDate).toLocaleDateString()}</p>
            </div>
            <div className="space-y-2">
              <p><strong>Patient Name:</strong> {invoice.patientName}</p>
              <p><strong>Patient ID:</strong> {invoice.patientId?._id || invoice.patientId}</p>
              <p><strong>Doctor:</strong> {invoice.doctorName}</p>
              <p><strong>Status:</strong> 
                <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                  invoice.status === 'paid' ? 'bg-green-100 text-green-700' : 
                  invoice.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                  'bg-red-100 text-red-700'
                }`}>
                  {invoice.status.toUpperCase()}
                </span>
              </p>
            </div>
          </div>

          {/* Items Table - Editable when in edit mode */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-2 text-left text-sm font-semibold">#</th>
                  <th className="px-4 py-2 text-left text-sm font-semibold">Description</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold">Quantity</th>
                  <th className="px-4 py-2 text-right text-sm font-semibold">Unit Price (₹)</th>
                  <th className="px-4 py-2 text-right text-sm font-semibold">Total (₹)</th>
                  {isEditing && <th className="px-4 py-2 text-center text-sm font-semibold">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y">
                {editedInvoice.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2 text-sm">{idx + 1}</td>
                    <td className="px-4 py-2 text-sm">
                      {isEditing ? (
                        <input
                          type="text"
                          className="w-full px-2 py-1 border rounded"
                          value={item.description}
                          onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                        />
                      ) : item.description}
                    </td>
                    <td className="px-4 py-2 text-sm text-center">
                      {isEditing ? (
                        <input
                          type="number"
                          className="w-20 px-2 py-1 border rounded text-center"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(idx, 'quantity', parseInt(e.target.value) || 0)}
                        />
                      ) : item.quantity}
                    </td>
                    <td className="px-4 py-2 text-sm text-right">
                      {isEditing ? (
                        <input
                          type="number"
                          className="w-24 px-2 py-1 border rounded text-right"
                          value={item.unitPrice}
                          onChange={(e) => handleItemChange(idx, 'unitPrice', parseInt(e.target.value) || 0)}
                        />
                      ) : `₹${item.unitPrice.toLocaleString()}`}
                    </td>
                    <td className="px-4 py-2 text-sm text-right">₹{item.total.toLocaleString()}</td>
                    {isEditing && (
                      <td className="px-4 py-2 text-center">
                        <button
                          onClick={() => handleRemoveItem(idx)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
             </table>
             
            {isEditing && (
              <button
                onClick={handleAddItem}
                className="mt-3 flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
              >
                <Plus className="w-4 h-4" /> Add Item
              </button>
            )}
          </div>

          {/* Totals - Editable discount */}
          <div className="flex justify-end">
            <div className="w-80 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>CGST (9%):</span>
                <span>₹{(subtotal * 0.09).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>SGST (9%):</span>
                <span>₹{(subtotal * 0.09).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Discount:</span>
                {isEditing ? (
                  <input
                    type="number"
                    className="w-24 px-2 py-1 border rounded text-right"
                    value={editedInvoice.discount}
                    onChange={(e) => setEditedInvoice({ ...editedInvoice, discount: parseInt(e.target.value) || 0 })}
                  />
                ) : (
                  <span>₹{editedInvoice.discount.toLocaleString()}</span>
                )}
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total Amount:</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Notes - Editable */}
          <div className="text-sm text-gray-600">
            <p><strong>Notes:</strong></p>
            {isEditing ? (
              <textarea
                className="w-full px-3 py-2 border rounded mt-1"
                rows="2"
                value={editedInvoice.notes}
                onChange={(e) => setEditedInvoice({ ...editedInvoice, notes: e.target.value })}
              />
            ) : (
              <p>{invoice.notes || 'No notes'}</p>
            )}
          </div>

          {/* Amount in Words */}
          <div className="text-sm text-gray-600">
            <p><strong>Amount in words:</strong> {total.toLocaleString()} Rupees Only</p>
          </div>

          {/* Payment Details (if paid) */}
          {invoice.status === 'paid' && (
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-700">Payment Received</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                <p><strong>Payment Date:</strong> {new Date(invoice.paymentDate).toLocaleDateString()}</p>
                <p><strong>Payment Method:</strong> {invoice.paymentMethod || 'Card'}</p>
              </div>
            </div>
          )}

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 pt-4 border-t">
            <div className="text-center">
              <div className="border-t border-gray-300 pt-2 mt-8">
                <p className="text-sm font-medium">{invoice.doctorSignature}</p>
                <p className="text-xs text-gray-500">Doctor's Signature</p>
              </div>
            </div>
            <div className="text-center">
              <div className="border-t border-gray-300 pt-2 mt-8">
                <p className="text-sm font-medium">{invoice.patientSignature || invoice.patientName}</p>
                <p className="text-xs text-gray-500">Patient's Signature</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-gray-400 pt-4 border-t">
            <p>Thank you for choosing ClinicCare. This is a computer-generated invoice.</p>
          </div>
        </div>

        {/* Action Buttons */}
        {!isEditing && (
          <div className="flex justify-end gap-3 p-4 border-t bg-gray-50 print:hidden">
            <Button variant="outline" icon={<Printer className="w-4 h-4" />} onClick={handlePrint}>
              Print
            </Button>
            {invoice.status !== 'paid' && (
              <Button onClick={handleMarkAsPaid} loading={loading}>
                Mark as Paid
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Invoice;