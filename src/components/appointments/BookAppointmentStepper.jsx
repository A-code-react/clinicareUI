import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { appointmentService } from '../../services/appointmentService';
import { patientService } from '../../services/patientService';
import { doctorService } from '../../services/doctorService';

const steps = [
  { id: 1, title: 'Select Patient' },
  { id: 2, title: 'Select Doctor' },
  { id: 3, title: 'Choose Date & Time' },
  { id: 4, title: 'Confirm' },
];

const BookAppointmentStepper = ({ onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    patientName: '',
    doctorId: '',
    doctorName: '',
    date: '',
    timeSlot: '',
    type: 'consultation',
    symptoms: '',
    notes: ''
  });

  // Fetch patients on mount
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await patientService.getAll({ limit: 100 });
        if (response.success) {
          setPatients(response.data);
        }
      } catch (error) {
        console.error('Error fetching patients:', error);
        toast.error('Failed to load patients');
      }
    };
    fetchPatients();
  }, []);

  // Fetch doctors on mount
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await doctorService.getAll({ limit: 100 });
        if (response.success) {
          setDoctors(response.data);
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
        toast.error('Failed to load doctors');
      }
    };
    fetchDoctors();
  }, []);

  // Fetch available slots when doctor and date are selected
  useEffect(() => {
    const fetchSlots = async () => {
      if (formData.doctorId && formData.date) {
        setLoading(true);
        try {
          const response = await appointmentService.getAvailableSlots(formData.doctorId, formData.date);
          if (response.success) {
            setAvailableSlots(response.data.availableSlots || []);
          }
        } catch (error) {
          console.error('Error fetching slots:', error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchSlots();
  }, [formData.doctorId, formData.date]);

  const handleNext = async () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit appointment
      setLoading(true);
      try {
        const appointmentData = {
          patientId: formData.patientId,
          doctorId: formData.doctorId,
          date: formData.date,
          time: formData.timeSlot,
          type: formData.type,
          symptoms: formData.symptoms,
          notes: formData.notes
        };
        await appointmentService.create(appointmentData);
        onSuccess();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to book appointment');
      } finally {
        setLoading(false);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Select Patient</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {patients.map((patient) => (
                <label
                  key={patient._id}
                  className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${
                    formData.patientId === patient._id ? 'border-primary-500 bg-primary-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="patient"
                    value={patient._id}
                    checked={formData.patientId === patient._id}
                    onChange={() => setFormData({ 
                      ...formData, 
                      patientId: patient._id, 
                      patientName: patient.name 
                    })}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{patient.name}</p>
                    <p className="text-xs text-gray-500">{patient.phone} • {patient.email}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Select Doctor</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {doctors.map((doctor) => (
                <label
                  key={doctor._id}
                  className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${
                    formData.doctorId === doctor._id ? 'border-primary-500 bg-primary-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="doctor"
                    value={doctor._id}
                    checked={formData.doctorId === doctor._id}
                    onChange={() => setFormData({ 
                      ...formData, 
                      doctorId: doctor._id, 
                      doctorName: doctor.name 
                    })}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{doctor.name}</p>
                    <p className="text-xs text-gray-500">{doctor.specialty} • ₹{doctor.consultationFee}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Choose Date & Time</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                min={new Date().toISOString().split('T')[0]}
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value, timeSlot: '' })}
              />
            </div>
            
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <>
                {availableSlots.length > 0 ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Available Time Slots</label>
                    <div className="grid grid-cols-3 gap-2">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setFormData({ ...formData, timeSlot: slot })}
                          className={`p-2 rounded-lg text-sm transition-all ${
                            formData.timeSlot === slot
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : formData.date && (
                  <div className="text-center py-4 text-gray-500">
                    No available slots for selected date
                  </div>
                )}
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Appointment Type</label>
              <select
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="consultation">Consultation</option>
                <option value="checkup">Checkup</option>
                <option value="follow-up">Follow-up</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Symptoms (Optional)</label>
              <textarea
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows="2"
                placeholder="Describe symptoms..."
                value={formData.symptoms}
                onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes (Optional)</label>
              <textarea
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows="2"
                placeholder="Any additional notes..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Confirm Appointment</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between pb-2 border-b">
                <span className="text-gray-500">Patient:</span>
                <span className="font-medium">{formData.patientName}</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span className="text-gray-500">Doctor:</span>
                <span className="font-medium">{formData.doctorName}</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span className="text-gray-500">Date:</span>
                <span className="font-medium">{formData.date}</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span className="text-gray-500">Time:</span>
                <span className="font-medium">{formData.timeSlot}</span>
              </div>
              <div className="flex justify-between pb-2 border-b">
                <span className="text-gray-500">Type:</span>
                <span className="font-medium capitalize">{formData.type}</span>
              </div>
              {formData.symptoms && (
                <div className="flex justify-between pb-2 border-b">
                  <span className="text-gray-500">Symptoms:</span>
                  <span className="font-medium text-right">{formData.symptoms}</span>
                </div>
              )}
              {formData.notes && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Notes:</span>
                  <span className="font-medium text-right">{formData.notes}</span>
                </div>
              )}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1: return formData.patientId;
      case 2: return formData.doctorId;
      case 3: return formData.date && formData.timeSlot;
      default: return true;
    }
  };

  return (
    <div>
      {/* Stepper Header */}
      <div className="flex justify-between mb-8">
        {steps.map((step) => (
          <div key={step.id} className="flex-1 text-center">
            <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center text-sm font-semibold ${
              currentStep > step.id
                ? 'bg-green-600 text-white'
                : currentStep === step.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-500'
            }`}>
              {currentStep > step.id ? <Check className="w-4 h-4" /> : step.id}
            </div>
            <p className="text-xs mt-2 text-gray-600">{step.title}</p>
            {step.id < steps.length && (
              <div className="h-0.5 bg-gray-200 mt-4 -mx-4"></div>
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      {renderStep()}

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8 pt-4 border-t">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="flex items-center gap-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        <button
          onClick={handleNext}
          disabled={!isStepValid() || loading}
          className="flex items-center gap-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          ) : currentStep === steps.length ? (
            'Confirm Booking'
          ) : (
            <>Next <ChevronRight className="w-4 h-4" /></>
          )}
        </button>
      </div>
    </div>
  );
};

export default BookAppointmentStepper;