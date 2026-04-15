import { useState } from 'react';
import { User, Mail, Phone, Calendar, MapPin, Heart, AlertCircle } from 'lucide-react';
import Button from '../common/Button';

const PatientForm = ({ patient, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState(patient || {
    name: '',
    email: '',
    phone: '',
    dob: '',
    age: '',
    gender: '',
    bloodGroup: '',
    address: '',
    emergencyContact: '',
    allergies: '',
    medicalHistory: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Patient Data:', formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-primary-600" />
          Basic Information
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 md:col-span-1">
            <label className="label">Full Name *</label>
            <input
              type="text"
              required
              className="input"
              placeholder="Enter full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Date of Birth *</label>
            <input
              type="date"
              required
              className="input"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Age</label>
            <input
              type="number"
              className="input"
              placeholder="Auto-calculated"
              readOnly
              value={formData.age}
            />
          </div>
          <div>
            <label className="label">Gender *</label>
            <select
              required
              className="input"
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            >
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="label">Blood Group</label>
            <select
              className="input"
              value={formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
            >
              <option value="">Select</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>O+</option>
              <option>O-</option>
              <option>AB+</option>
              <option>AB-</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Mail className="w-5 h-5 text-primary-600" />
          Contact Information
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 md:col-span-1">
            <label className="label">Email *</label>
            <input
              type="email"
              required
              className="input"
              placeholder="patient@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Phone Number *</label>
            <input
              type="tel"
              required
              className="input"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div className="col-span-2">
            <label className="label">Address</label>
            <textarea
              className="input"
              rows="2"
              placeholder="Enter complete address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
          <div className="col-span-2">
            <label className="label">Emergency Contact</label>
            <input
              type="text"
              className="input"
              placeholder="Name and phone number"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Medical Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Heart className="w-5 h-5 text-primary-600" />
          Medical Information
        </h3>
        <div className="space-y-4">
          <div>
            <label className="label">Allergies</label>
            <textarea
              className="input"
              rows="2"
              placeholder="List any allergies (medications, food, etc.)"
              value={formData.allergies}
              onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Medical History</label>
            <textarea
              className="input"
              rows="3"
              placeholder="Previous surgeries, chronic conditions, etc."
              value={formData.medicalHistory}
              onChange={(e) => setFormData({ ...formData, medicalHistory: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {patient ? 'Update Patient' : 'Register Patient'}
        </Button>
      </div>
    </form>
  );
};

export default PatientForm;