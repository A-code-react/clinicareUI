import { useState } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Drawer from '../components/common/Drawer';
import PrescriptionForm from '../components/prescriptions/PrescriptionForm';
import { Search, FileText, Plus, Printer } from 'lucide-react';

const Prescriptions = ({ userRole = 'admin' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [prescriptions] = useState([
    { id: 'PR001', patient: 'John Doe', doctor: 'Dr. Sarah Smith', date: '2024-01-15', medicines: 3, status: 'active' },
    { id: 'PR002', patient: 'Emma Wilson', doctor: 'Dr. Mike Johnson', date: '2024-01-14', medicines: 2, status: 'active' },
    { id: 'PR003', patient: 'Robert Brown', doctor: 'Dr. Sarah Smith', date: '2024-01-13', medicines: 4, status: 'completed' },
  ]);

  const filteredPrescriptions = prescriptions.filter(p =>
    p.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Prescriptions</h1>
            <p className="text-gray-500 mt-1">Manage patient prescriptions</p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setShowAddDrawer(true)}>
            New Prescription
          </Button>
        </div>

        {/* Search */}
        <div className="card">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by patient name or prescription ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Prescriptions List */}
        <div className="space-y-3">
          {filteredPrescriptions.map((prescription) => (
            <div key={prescription.id} className="card hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">{prescription.id}</p>
                  <h3 className="font-semibold text-lg mt-1">{prescription.patient}</h3>
                  <p className="text-sm text-gray-600">{prescription.doctor}</p>
                  <div className="flex gap-3 mt-2 text-xs text-gray-500">
                    <span>📅 {prescription.date}</span>
                    <span>💊 {prescription.medicines} medicines</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                    <Printer className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                    <FileText className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Drawer isOpen={showAddDrawer} onClose={() => setShowAddDrawer(false)} title="New Prescription" size="large">
          <PrescriptionForm onSuccess={() => setShowAddDrawer(false)} />
        </Drawer>
      </div>
    </Layout>
  );
};

export default Prescriptions;