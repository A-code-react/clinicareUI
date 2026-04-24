import { Printer, Calendar, User, Stethoscope, FileText, Pill, Clock } from 'lucide-react';

const PrescriptionDetails = ({ prescription, onClose, onPrint }) => {
  const getStatusBadge = (isActive) => {
    return isActive 
      ? <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Active</span>
      : <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">Inactive</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-primary-600">{prescription.prescriptionNumber}</h3>
          <p className="text-sm text-gray-500">Created: {new Date(prescription.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onPrint(prescription)}
            className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
            title="Print"
          >
            <Printer className="w-5 h-5" />
          </button>
          {getStatusBadge(prescription.isActive)}
        </div>
      </div>

      {/* Patient & Doctor Info */}
      <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
        <div>
          <p className="text-xs text-gray-500 flex items-center gap-1"><User className="w-3 h-3" /> Patient</p>
          <p className="font-medium">{prescription.patientId?.name}</p>
          <p className="text-sm text-gray-500">{prescription.patientId?.phone}</p>
          <p className="text-sm text-gray-500">{prescription.patientId?.age} yrs, {prescription.patientId?.gender}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 flex items-center gap-1"><Stethoscope className="w-3 h-3" /> Doctor</p>
          <p className="font-medium">{prescription.doctorId?.name}</p>
          <p className="text-sm text-gray-500">{prescription.doctorId?.specialty}</p>
          <p className="text-sm text-gray-500">Fee: ₹{prescription.doctorId?.consultationFee}</p>
        </div>
      </div>

      {/* Diagnosis & Symptoms */}
      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium text-gray-700 flex items-center gap-1"><FileText className="w-4 h-4" /> Diagnosis</p>
          <p className="text-gray-600">{prescription.diagnosis}</p>
        </div>
        {prescription.symptoms && (
          <div>
            <p className="text-sm font-medium text-gray-700">Symptoms</p>
            <p className="text-gray-600">{prescription.symptoms}</p>
          </div>
        )}
      </div>

      {/* Medicines */}
      <div>
        <h4 className="font-semibold mb-3 flex items-center gap-1"><Pill className="w-4 h-4" /> Medicines</h4>
        <div className="space-y-3">
          {prescription.medicines?.map((med, idx) => (
            <div key={idx} className="p-3 border rounded-lg">
              <p className="font-medium">{med.name}</p>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                <div><span className="text-gray-500">Dosage:</span> {med.dosage}</div>
                <div><span className="text-gray-500">Frequency:</span> {med.frequency}</div>
                <div><span className="text-gray-500">Duration:</span> {med.duration}</div>
                <div><span className="text-gray-500">Timing:</span> {med.timing?.join(', ') || '-'}</div>
              </div>
              {med.instructions && (
                <p className="text-sm text-gray-500 mt-2"><span className="text-gray-400">Instructions:</span> {med.instructions}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Follow-up & Notes */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-500 flex items-center gap-1"><Calendar className="w-4 h-4" /> Follow-up Date</p>
          <p className="font-medium">{new Date(prescription.followUpDate).toLocaleDateString()}</p>
        </div>
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500 flex items-center gap-1"><Clock className="w-4 h-4" /> Last Updated</p>
          <p className="font-medium">{new Date(prescription.updatedAt).toLocaleDateString()}</p>
        </div>
      </div>

      {prescription.notes && (
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium text-gray-700">Additional Notes</p>
          <p className="text-gray-600">{prescription.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="pt-4 border-t text-center text-xs text-gray-400">
        <p>This is a computer-generated prescription. Valid with doctor's signature.</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={onClose}
          className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          Close
        </button>
        <button
          onClick={() => onPrint(prescription)}
          className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" /> Print
        </button>
      </div>
    </div>
  );
};

export default PrescriptionDetails;