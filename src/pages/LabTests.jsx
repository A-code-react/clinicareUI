import { useState } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { Plus, Search, FlaskConical } from 'lucide-react';

const LabTests = ({ userRole = 'admin' }) => {
  const [searchTerm, setSearchTerm] = useState('');
const [tests] = useState([
  // Hematology Tests
  { id: 'T001', name: 'Complete Blood Count (CBC)', category: 'Hematology', price: 500, turnaround: '4 hours', preparation: 'No special preparation required' },
  { id: 'T002', name: 'Hemoglobin (Hb)', category: 'Hematology', price: 150, turnaround: '2 hours', preparation: 'No special preparation required' },
  { id: 'T003', name: 'Blood Sugar (Fasting)', category: 'Biochemistry', price: 200, turnaround: '3 hours', preparation: 'Fast for 8-10 hours' },
  { id: 'T004', name: 'Lipid Profile', category: 'Biochemistry', price: 800, turnaround: '6 hours', preparation: 'Fast for 12 hours' },
  { id: 'T005', name: 'Liver Function Test (LFT)', category: 'Biochemistry', price: 600, turnaround: '6 hours', preparation: 'Fast for 8-10 hours' },
  { id: 'T006', name: 'Kidney Function Test (KFT)', category: 'Biochemistry', price: 550, turnaround: '6 hours', preparation: 'No special preparation required' },
  { id: 'T007', name: 'Thyroid Profile (T3, T4, TSH)', category: 'Endocrinology', price: 750, turnaround: '8 hours', preparation: 'No special preparation required' },
  { id: 'T008', name: 'Vitamin D (25-Hydroxy)', category: 'Endocrinology', price: 1200, turnaround: '48 hours', preparation: 'No special preparation required' },
  { id: 'T009', name: 'Vitamin B12', category: 'Endocrinology', price: 900, turnaround: '48 hours', preparation: 'No special preparation required' },
  { id: 'T010', name: 'Urine Routine & Microscopy', category: 'Urinalysis', price: 250, turnaround: '4 hours', preparation: 'Morning sample preferred' },
  { id: 'T011', name: 'Stool Routine', category: 'Stool Analysis', price: 200, turnaround: '4 hours', preparation: 'Collect sample in sterile container' },
  { id: 'T012', name: 'Dengue NS1 Antigen', category: 'Infectious Diseases', price: 1200, turnaround: '24 hours', preparation: 'No special preparation required' },
  { id: 'T013', name: 'Malaria Antigen Test', category: 'Infectious Diseases', price: 800, turnaround: '24 hours', preparation: 'No special preparation required' },
  { id: 'T014', name: 'COVID-19 RT-PCR', category: 'Infectious Diseases', price: 500, turnaround: '24 hours', preparation: 'No special preparation required' },
  { id: 'T015', name: 'Chest X-Ray', category: 'Radiology', price: 450, turnaround: '2 hours', preparation: 'No special preparation required' },
  { id: 'T016', name: 'ECG (Electrocardiogram)', category: 'Cardiology', price: 350, turnaround: '1 hour', preparation: 'No special preparation required' },
  { id: 'T017', name: 'Echocardiogram (2D Echo)', category: 'Cardiology', price: 1800, turnaround: '48 hours', preparation: 'No special preparation required' },
  { id: 'T018', name: 'Pap Smear', category: 'Gynecology', price: 600, turnaround: '72 hours', preparation: 'Avoid 5 days before/after periods' },
  { id: 'T019', name: 'Pregnancy Test (Urine)', category: 'Gynecology', price: 150, turnaround: '2 hours', preparation: 'Morning sample preferred' },
  { id: 'T020', name: 'HBA1C (Glycated Hemoglobin)', category: 'Diabetology', price: 500, turnaround: '6 hours', preparation: 'No special preparation required' },
  { id: 'T021', name: 'Iron Studies', category: 'Hematology', price: 700, turnaround: '8 hours', preparation: 'Fast for 8-10 hours' },
  { id: 'T022', name: 'Allergy Panel (Food)', category: 'Immunology', price: 2500, turnaround: '72 hours', preparation: 'No special preparation required' },
  { id: 'T023', name: 'Allergy Panel (Inhalants)', category: 'Immunology', price: 2500, turnaround: '72 hours', preparation: 'No special preparation required' },
  { id: 'T024', name: 'PSA (Prostate Specific Antigen)', category: 'Oncology', price: 850, turnaround: '24 hours', preparation: 'No special preparation required' },
  { id: 'T025', name: 'CA-125 (Ovarian Cancer Marker)', category: 'Oncology', price: 1200, turnaround: '48 hours', preparation: 'No special preparation required' },
]);

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Lab Tests</h1>
            <p className="text-gray-500 mt-1">Manage diagnostic tests and results</p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />}>Add Test</Button>
        </div>

        <div className="card">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tests..."
              className="input pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map((test) => (
            <div key={test.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <FlaskConical className="w-5 h-5 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{test.name}</h3>
                  <p className="text-sm text-gray-500">{test.category}</p>
                  <div className="flex justify-between mt-3 text-sm">
                    <span className="text-primary-600 font-medium">₹{test.price}</span>
                    <span className="text-gray-500">⏱️ {test.turnaround}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default LabTests;