import { useState } from 'react';
import Button from '../common/Button';
import { Plus, Trash2, Printer } from 'lucide-react';

const PrescriptionForm = ({ onSuccess }) => {
  const [patient, setPatient] = useState('');
  const [doctor, setDoctor] = useState('');
  const [medicines, setMedicines] = useState([
    { id: 1, name: '', dosage: '', duration: '', instructions: '' }
  ]);

  const addMedicine = () => {
    setMedicines([...medicines, { id: Date.now(), name: '', dosage: '', duration: '', instructions: '' }]);
  };

  const removeMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  const updateMedicine = (id, field, value) => {
    setMedicines(medicines.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ patient, doctor, medicines });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Patient Name *</label>
          <input
            type="text"
            required
            className="input"
            placeholder="Search or select patient"
            value={patient}
            onChange={(e) => setPatient(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Doctor *</label>
          <select
            required
            className="input"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
          >
            <option value="">Select Doctor</option>
            <option>Dr. Sarah Smith</option>
            <option>Dr. Mike Johnson</option>
            <option>Dr. Lisa Brown</option>
          </select>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="label">Medicines *</label>
          <Button type="button" variant="outline" size="sm" icon={<Plus className="w-3 h-3" />} onClick={addMedicine}>
            Add Medicine
          </Button>
        </div>
        
        <div className="space-y-3">
          {medicines.map((med) => (
            <div key={med.id} className="p-4 border rounded-lg bg-gray-50">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Medicine name"
                  className="input"
                  value={med.name}
                  onChange={(e) => updateMedicine(med.id, 'name', e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Dosage (e.g., 500mg)"
                  className="input"
                  value={med.dosage}
                  onChange={(e) => updateMedicine(med.id, 'dosage', e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Duration (e.g., 7 days)"
                  className="input"
                  value={med.duration}
                  onChange={(e) => updateMedicine(med.id, 'duration', e.target.value)}
                  required
                />
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Instructions"
                    className="input pr-10"
                    value={med.instructions}
                    onChange={(e) => updateMedicine(med.id, 'instructions', e.target.value)}
                  />
                  {medicines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMedicine(med.id)}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button variant="outline" type="button" onClick={onSuccess}>Cancel</Button>
        <Button type="submit">Save Prescription</Button>
        <Button variant="outline" icon={<Printer className="w-4 h-4" />}>Print</Button>
      </div>
    </form>
  );
};

export default PrescriptionForm;