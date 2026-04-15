import { X, Printer, Download, CheckCircle } from 'lucide-react';
import Button from '../common/Button';
import toast from 'react-hot-toast';

const Invoice = ({ invoice, onClose }) => {
  // Calculate totals
  const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;

  const handlePrint = () => {
    window.print();
    toast.success('Preparing print...');
  };

  const handleDownloadPDF = () => {
    toast.success(`Downloading ${invoice.id}.pdf`);
    console.log('Downloading invoice:', invoice);
  };

  const handleMarkAsPaid = () => {
    toast.success(`Invoice ${invoice.id} marked as paid`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:p-0">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto print:max-h-none print:overflow-visible">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b print:hidden">
          <h2 className="text-xl font-bold">Invoice Details</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Invoice Content */}
        <div className="p-6 space-y-6 print:p-4">
          {/* Clinic Header */}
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
              <p><strong>Invoice No:</strong> {invoice.id}</p>
              <p><strong>Invoice Date:</strong> {invoice.date}</p>
              <p><strong>Invoice Time:</strong> {invoice.time || '10:30 AM'}</p>
              <p><strong>Due Date:</strong> {invoice.date}</p>
            </div>
            <div className="space-y-2">
              <p><strong>Patient Name:</strong> {invoice.patient}</p>
              <p><strong>Patient ID:</strong> {invoice.patientId || 'P' + invoice.id.split('-')[1]}</p>
              <p><strong>Doctor:</strong> {invoice.doctor}</p>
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

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-2 text-left text-sm font-semibold">#</th>
                  <th className="px-4 py-2 text-left text-sm font-semibold">Description</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold">Quantity</th>
                  <th className="px-4 py-2 text-right text-sm font-semibold">Unit Price (₹)</th>
                  <th className="px-4 py-2 text-right text-sm font-semibold">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {invoice.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2 text-sm">{idx + 1}</td>
                    <td className="px-4 py-2 text-sm">{item.description}</td>
                    <td className="px-4 py-2 text-sm text-center">{item.quantity}</td>
                    <td className="px-4 py-2 text-sm text-right">₹{item.unitPrice.toLocaleString()}</td>
                    <td className="px-4 py-2 text-sm text-right">₹{item.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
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
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total Amount:</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Amount in Words */}
          <div className="text-sm text-gray-600">
            <p><strong>Amount in words:</strong> {new Number(total).toLocaleString()} Rupees Only</p>
          </div>

          {/* Payment Details */}
          {invoice.status === 'paid' && (
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-700">Payment Received</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                <p><strong>Payment Date:</strong> {invoice.paymentDate}</p>
                <p><strong>Payment Method:</strong> {invoice.paymentMethod || 'Card'}</p>
                <p><strong>Transaction ID:</strong> TXN{Math.floor(Math.random() * 1000000)}</p>
              </div>
            </div>
          )}

          {/* Terms & Conditions */}
          <div className="text-xs text-gray-400 border-t pt-4">
            <p><strong>Terms & Conditions:</strong></p>
            <p>1. Payment is due within 15 days of invoice date.</p>
            <p>2. Late payments may incur additional charges.</p>
            <p>3. This is a computer-generated invoice, no signature required.</p>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 pt-4 border-t">
            <div className="text-center">
              <div className="border-t border-gray-300 pt-2 mt-8">
                <p className="text-sm font-medium">{invoice.doctorSignature || 'Dr. Sarah Smith'}</p>
                <p className="text-xs text-gray-500">Doctor's Signature</p>
              </div>
            </div>
            <div className="text-center">
              <div className="border-t border-gray-300 pt-2 mt-8">
                <p className="text-sm font-medium">{invoice.patientSignature || invoice.patient}</p>
                <p className="text-xs text-gray-500">Patient's Signature</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-gray-400 pt-4 border-t">
            <p>Thank you for choosing ClinicCare. This is a computer-generated invoice.</p>
            <p>For any queries, please contact support@clinicare.com</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 p-4 border-t bg-gray-50 print:hidden">
          <Button variant="outline" icon={<Printer className="w-4 h-4" />} onClick={handlePrint}>
            Print
          </Button>
          <Button variant="outline" icon={<Download className="w-4 h-4" />} onClick={handleDownloadPDF}>
            Download PDF
          </Button>
          {invoice.status !== 'paid' && (
            <Button onClick={handleMarkAsPaid}>
              Mark as Paid
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Invoice;