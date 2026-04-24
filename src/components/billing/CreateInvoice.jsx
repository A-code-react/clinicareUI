import { useState, useEffect } from 'react';
import { X, Plus, Trash2, Save, User, Stethoscope, Calendar } from 'lucide-react';
import Button from '../common/Button';
import toast from 'react-hot-toast';
import { billingService } from '../../services/billingService';
import { patientService } from '../../services/patientService';
import { doctorService } from '../../services/doctorService';
import { appointmentService } from '../../services/appointmentService';

const CreateInvoice = ({ onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [loadingPatients, setLoadingPatients] = useState(false);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [loadingAppointments, setLoadingAppointments] = useState(false);
  
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    appointmentId: '',
    items: [
      { description: '', quantity: 1, unitPrice: 0, total: 0 }
    ],
    discount: 0,
    notes: ''
  });

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  // Calculate totals
  const subtotal = formData.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const tax = subtotal * 0.18;
  const total = subtotal + tax - formData.discount;

  // Fetch patients for dropdown
  const fetchPatients = async () => {
    setLoadingPatients(true);
    try {
      const response = await patientService.getAll({ limit: 100 });
      if (response.success) {
        setPatients(response.data);
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
      toast.error('Failed to load patients');
    } finally {
      setLoadingPatients(false);
    }
  };

  // Fetch doctors for dropdown
  const fetchDoctors = async () => {
    setLoadingDoctors(true);
    try {
      const response = await doctorService.getAll({ limit: 100 });
      if (response.success) {
        setDoctors(response.data);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
      toast.error('Failed to load doctors');
    } finally {
      setLoadingDoctors(false);
    }
  };

  // Fetch appointments for selected patient
  const fetchAppointments = async (patientId) => {
    if (!patientId) {
      setAppointments([]);
      return;
    }
    
    setLoadingAppointments(true);
    try {
      const response = await appointmentService.getAll({ 
        patientId, 
        limit: 50,
        status: 'completed' // Only completed appointments
      });
      if (response.success) {
        setAppointments(response.data);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoadingAppointments(false);
    }
  };

  // Load patients and doctors on mount
  useEffect(() => {
    fetchPatients();
    fetchDoctors();
  }, []);

  // Load appointments when patient changes
  useEffect(() => {
    if (formData.patientId) {
      fetchAppointments(formData.patientId);
      const patient = patients.find(p => p._id === formData.patientId);
      setSelectedPatient(patient);
    } else {
      setAppointments([]);
      setSelectedPatient(null);
    }
  }, [formData.patientId, patients]);

  // Set doctor details when doctor changes
  useEffect(() => {
    const doctor = doctors.find(d => d._id === formData.doctorId);
    setSelectedDoctor(doctor);
  }, [formData.doctorId, doctors]);

  // Generate invoice from appointment
  const handleAppointmentSelect = async (appointmentId) => {
    const appointment = appointments.find(a => a._id === appointmentId);
    if (appointment) {
      // Auto-fill from appointment
      setFormData(prev => ({
        ...prev,
        appointmentId,
        doctorId: appointment.doctorId?._id || appointment.doctorId,
        items: [
          { 
            description: 'Consultation Fee', 
            quantity: 1, 
            unitPrice: appointment.doctorId?.consultationFee || 500,
            total: appointment.doctorId?.consultationFee || 500
          }
        ]
      }));
    }
  };

  const handleAddItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        { description: '', quantity: 1, unitPrice: 0, total: 0 }
      ]
    });
  };

  const handleRemoveItem = (index) => {
    if (formData.items.length === 1) {
      toast.error('At least one item is required');
      return;
    }
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    newItems[index].total = newItems[index].quantity * newItems[index].unitPrice;
    setFormData({ ...formData, items: newItems });
  };

  // Validation before submit
  const validateForm = () => {
    const errors = [];

    if (!formData.patientId) {
      errors.push('Please select a patient');
    }
    if (!formData.doctorId) {
      errors.push('Please select a doctor');
    }
    if (formData.items.length === 0) {
      errors.push('At least one item is required');
    }
    
    for (let i = 0; i < formData.items.length; i++) {
      const item = formData.items[i];
      if (!item.description.trim()) {
        errors.push(`Item ${i + 1}: Description is required`);
      }
      if (item.quantity <= 0) {
        errors.push(`Item ${i + 1}: Quantity must be greater than 0`);
      }
      if (item.unitPrice <= 0) {
        errors.push(`Item ${i + 1}: Unit price must be greater than 0`);
      }
    }

    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        patientId: formData.patientId,
        doctorId: formData.doctorId,
        appointmentId: formData.appointmentId || null,
        items: formData.items.map(item => ({
          description: item.description,
          quantity: item.quantity,
          unitPrice: item.unitPrice
        })),
        discount: formData.discount,
        notes: formData.notes
      };

      const response = await billingService.createInvoice(submitData);
      
      if (response.success) {
        toast.success(`Invoice ${response.data.invoiceNumber} created successfully`);
        if (onSuccess) onSuccess(response.data);
        onClose();
      }
    } catch (error) {
      console.error('Error creating invoice:', error);
      
      // Handle different error types
      if (error.response?.status === 403) {
        toast.error('You do not have permission to create invoices');
      } else if (error.response?.status === 404) {
        toast.error('Patient or Doctor not found');
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to create invoice. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white">
          <h2 className="text-xl font-semibold">Create New Invoice</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Patient & Doctor Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Patient <span className="text-red-500">*</span>
              </label>
              <select
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={formData.patientId}
                onChange={(e) => setFormData({ ...formData, patientId: e.target.value, appointmentId: '' })}
                disabled={loadingPatients}
              >
                <option value="">Select Patient</option>
                {patients.map(patient => (
                  <option key={patient._id} value={patient._id}>
                    {patient.name} - {patient.phone}
                  </option>
                ))}
              </select>
              {loadingPatients && <p className="text-xs text-gray-400 mt-1">Loading patients...</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Doctor <span className="text-red-500">*</span>
              </label>
              <select
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={formData.doctorId}
                onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                disabled={loadingDoctors}
              >
                <option value="">Select Doctor</option>
                {doctors.map(doctor => (
                  <option key={doctor._id} value={doctor._id}>
                    {doctor.name} - {doctor.specialty} (₹{doctor.consultationFee})
                  </option>
                ))}
              </select>
              {loadingDoctors && <p className="text-xs text-gray-400 mt-1">Loading doctors...</p>}
            </div>
          </div>

          {/* Appointment Selection (Optional) */}
          {formData.patientId && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Link to Appointment (Optional)
              </label>
              <select
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={formData.appointmentId}
                onChange={(e) => handleAppointmentSelect(e.target.value)}
                disabled={loadingAppointments}
              >
                <option value="">No appointment</option>
                {appointments.map(apt => (
                  <option key={apt._id} value={apt._id}>
                    {new Date(apt.date).toLocaleDateString()} - {apt.time} - Dr. {apt.doctorId?.name}
                  </option>
                ))}
              </select>
              {loadingAppointments && <p className="text-xs text-gray-400 mt-1">Loading appointments...</p>}
            </div>
          )}

          {/* Items Table */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Invoice Items <span className="text-red-500">*</span>
              </label>
              <Button type="button" variant="outline" size="sm" icon={<Plus className="w-3 h-3" />} onClick={handleAddItem}>
                Add Item
              </Button>
            </div>

            <div className="overflow-x-auto border rounded-lg">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Description</th>
                    <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 w-24">Quantity</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-500 w-28">Unit Price</th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-gray-500 w-28">Total</th>
                    <th className="px-3 py-2 text-center text-xs font-medium text-gray-500 w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {formData.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-3 py-2">
                        <input
                          type="text"
                          className="w-full px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="Item description"
                          value={item.description}
                          onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                          required
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          className="w-full px-2 py-1 border rounded text-center focus:outline-none focus:ring-2 focus:ring-primary-500"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(idx, 'quantity', parseInt(e.target.value) || 0)}
                          min="1"
                          required
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          className="w-full px-2 py-1 border rounded text-right focus:outline-none focus:ring-2 focus:ring-primary-500"
                          value={item.unitPrice}
                          onChange={(e) => handleItemChange(idx, 'unitPrice', parseInt(e.target.value) || 0)}
                          min="0"
                          required
                        />
                      </td>
                      <td className="px-3 py-2 text-right font-medium">
                        ₹{(item.quantity * item.unitPrice).toLocaleString()}
                      </td>
                      <td className="px-3 py-2 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(idx)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Discount & Notes */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Discount (₹)
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) || 0 })}
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Additional notes..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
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
              <div className="flex justify-between text-sm">
                <span>Discount:</span>
                <span>₹{formData.discount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total Amount:</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Selected Info Summary */}
          {(selectedPatient || selectedDoctor) && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium mb-2">Selected Information:</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {selectedPatient && (
                  <div>
                    <span className="text-gray-500">Patient:</span> {selectedPatient.name}
                  </div>
                )}
                {selectedDoctor && (
                  <div>
                    <span className="text-gray-500">Doctor:</span> {selectedDoctor.name} ({selectedDoctor.specialty})
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" loading={loading} icon={<Save className="w-4 h-4" />}>
              Create Invoice
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInvoice;