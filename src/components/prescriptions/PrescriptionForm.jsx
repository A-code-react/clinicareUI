import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { prescriptionService } from '../../services/prescriptionService';
import { patientService } from '../../services/patientService';
import { doctorService } from '../../services/doctorService';
import { appointmentService } from '../../services/appointmentService';

const PrescriptionForm = ({ prescription, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  
  const [formData, setFormData] = useState({
    patientId: prescription?.patientId?._id || '',
    doctorId: prescription?.doctorId?._id || '',
    appointmentId: prescription?.appointmentId?._id || '',
    diagnosis: prescription?.diagnosis || '',
    symptoms: prescription?.symptoms || '',
    notes: prescription?.notes || '',
    followUpDate: prescription?.followUpDate ? new Date(prescription.followUpDate).toISOString().split('T')[0] : '',
    medicines: prescription?.medicines || [
      { name: '', dosage: '', frequency: '', duration: '', instructions: '', timing: [] }
    ]
  });

  const timingOptions = ['morning', 'afternoon', 'evening', 'night'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [patientsRes, doctorsRes] = await Promise.all([
          patientService.getAll({ limit: 100 }),
          doctorService.getAll({ limit: 100 })
        ]);
        if (patientsRes.success) setPatients(patientsRes.data);
        if (doctorsRes.success) setDoctors(doctorsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (formData.patientId) {
        try {
          const response = await appointmentService.getAll({ patientId: formData.patientId, limit: 50 });
          if (response.success) setAppointments(response.data);
        } catch (error) {
          console.error('Error fetching appointments:', error);
        }
      }
    };
    fetchAppointments();
  }, [formData.patientId]);

  const addMedicine = () => {
    setFormData({
      ...formData,
      medicines: [...formData.medicines, { name: '', dosage: '', frequency: '', duration: '', instructions: '', timing: [] }]
    });
  };

  const removeMedicine = (index) => {
    const newMedicines = formData.medicines.filter((_, i) => i !== index);
    setFormData({ ...formData, medicines: newMedicines });
  };

  const updateMedicine = (index, field, value) => {
    const newMedicines = [...formData.medicines];
    newMedicines[index][field] = value;
    setFormData({ ...formData, medicines: newMedicines });
  };

  const toggleTiming = (medIndex, timing) => {
    const newMedicines = [...formData.medicines];
    const currentTimings = newMedicines[medIndex].timing || [];
    if (currentTimings.includes(timing)) {
      newMedicines[medIndex].timing = currentTimings.filter(t => t !== timing);
    } else {
      newMedicines[medIndex].timing = [...currentTimings, timing];
    }
    setFormData({ ...formData, medicines: newMedicines });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.patientId) {
      toast.error('Please select a patient');
      return;
    }
    if (!formData.doctorId) {
      toast.error('Please select a doctor');
      return;
    }
    if (!formData.diagnosis) {
      toast.error('Please enter diagnosis');
      return;
    }
    if (formData.medicines.length === 0 || !formData.medicines[0].name) {
      toast.error('Please add at least one medicine');
      return;
    }

    setLoading(true);
    try {
      if (prescription) {
        await prescriptionService.update(prescription._id, formData);
      } else {
        await prescriptionService.create(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving prescription:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Patient and Doctor Selection */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Patient *</label>
          <select
            required
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={formData.patientId}
            onChange={(e) => setFormData({ ...formData, patientId: e.target.value, appointmentId: '' })}
          >
            <option value="">Select Patient</option>
            {patients.map(patient => (
              <option key={patient._id} value={patient._id}>{patient.name} - {patient.phone}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Doctor *</label>
          <select
            required
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={formData.doctorId}
            onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
          >
            <option value="">Select Doctor</option>
            {doctors.map(doctor => (
              <option key={doctor._id} value={doctor._id}>{doctor.name} - {doctor.specialty}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Appointment Selection (Optional) */}
      {formData.patientId && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Related Appointment (Optional)</label>
          <select
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={formData.appointmentId}
            onChange={(e) => setFormData({ ...formData, appointmentId: e.target.value })}
          >
            <option value="">Select Appointment</option>
            {appointments.map(apt => (
              <option key={apt._id} value={apt._id}>
                {new Date(apt.date).toLocaleDateString()} - {apt.time} - {apt.type}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Diagnosis and Symptoms */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis *</label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={formData.diagnosis}
            onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
            placeholder="e.g., Upper Respiratory Infection"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Symptoms</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={formData.symptoms}
            onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
            placeholder="e.g., Fever, cough, sore throat"
          />
        </div>
      </div>

      {/* Medicines Section */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="block text-sm font-medium text-gray-700">Medicines *</label>
          <button
            type="button"
            onClick={addMedicine}
            className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
          >
            <Plus className="w-4 h-4" /> Add Medicine
          </button>
        </div>
        
        <div className="space-y-4">
          {formData.medicines.map((medicine, index) => (
            <div key={index} className="p-4 border rounded-lg bg-gray-50">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Medicine name *"
                  className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={medicine.name}
                  onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Dosage (e.g., 500mg)"
                  className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={medicine.dosage}
                  onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Frequency (e.g., Twice daily)"
                  className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={medicine.frequency}
                  onChange={(e) => updateMedicine(index, 'frequency', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Duration (e.g., 5 days)"
                  className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={medicine.duration}
                  onChange={(e) => updateMedicine(index, 'duration', e.target.value)}
                />
                <div className="col-span-2">
                  <input
                    type="text"
                    placeholder="Instructions"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={medicine.instructions}
                    onChange={(e) => updateMedicine(index, 'instructions', e.target.value)}
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-gray-500 mb-1 block">Timing</label>
                  <div className="flex gap-3">
                    {timingOptions.map(timing => (
                      <label key={timing} className="flex items-center gap-1">
                        <input
                          type="checkbox"
                          checked={medicine.timing?.includes(timing)}
                          onChange={() => toggleTiming(index, timing)}
                          className="w-4 h-4"
                        />
                        <span className="text-sm capitalize">{timing}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              {formData.medicines.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeMedicine(index)}
                  className="text-red-500 text-sm hover:text-red-700 flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" /> Remove
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Notes and Follow-up */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <textarea
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          rows="3"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Any additional instructions or notes..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Date</label>
        <input
          type="date"
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          value={formData.followUpDate}
          onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
        />
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : (prescription ? 'Update Prescription' : 'Create Prescription')}
        </button>
      </div>
    </form>
  );
};

export default PrescriptionForm;