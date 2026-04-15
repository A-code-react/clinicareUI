import { useState } from 'react';
import Button from '../common/Button';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';

const steps = [
  { id: 1, title: 'Select Patient' },
  { id: 2, title: 'Select Doctor' },
  { id: 3, title: 'Choose Date & Time' },
  { id: 4, title: 'Confirm' },
];

const BookAppointmentStepper = ({ onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    timeSlot: '',
    reason: '',
  });

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      onSuccess();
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
            <div className="space-y-2">
              {['John Doe', 'Sarah Smith', 'Mike Johnson', 'Emma Wilson'].map((patient) => (
                <label key={patient} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="patient"
                    value={patient}
                    checked={formData.patientId === patient}
                    onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium">{patient}</p>
                    <p className="text-xs text-gray-500">ID: P00{Math.floor(Math.random() * 100)}</p>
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
            <div className="space-y-2">
              {['Dr. Sarah Smith (Cardiologist)', 'Dr. Mike Johnson (Neurologist)', 'Dr. Lisa Brown (Pediatrician)'].map((doctor) => (
                <label key={doctor} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="doctor"
                    value={doctor}
                    checked={formData.doctorId === doctor}
                    onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                    className="w-4 h-4"
                  />
                  <span>{doctor}</span>
                </label>
              ))}
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Choose Date & Time</h3>
            <input
              type="date"
              className="input"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
            <div className="grid grid-cols-3 gap-2">
              {['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'].map((time) => (
                <button
                  key={time}
                  onClick={() => setFormData({ ...formData, timeSlot: time })}
                  className={`p-2 rounded-lg text-sm ${
                    formData.timeSlot === time
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Confirm Appointment</h3>
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p><strong>Patient:</strong> {formData.patientId}</p>
              <p><strong>Doctor:</strong> {formData.doctorId}</p>
              <p><strong>Date:</strong> {formData.date}</p>
              <p><strong>Time:</strong> {formData.timeSlot}</p>
            </div>
          </div>
        );
      
      default:
        return null;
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
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          icon={<ChevronLeft className="w-4 h-4" />}
        >
          Previous
        </Button>
        <Button
          onClick={handleNext}
          icon={currentStep === steps.length ? null : <ChevronRight className="w-4 h-4" />}
        >
          {currentStep === steps.length ? 'Confirm Booking' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default BookAppointmentStepper;