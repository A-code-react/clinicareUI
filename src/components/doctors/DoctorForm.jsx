import { useState } from 'react';
import Button from '../common/Button';
import { User, Mail, Phone, Calendar, Briefcase, Stethoscope } from 'lucide-react';

const DoctorForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    experience: '',
    qualification: '',
    consultationFee: '',
    availability: 'available',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Doctor Data:', formData);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Full Name *</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              required
              className="input pl-10"
              placeholder="Dr. John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="label">Email *</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="email"
              required
              className="input pl-10"
              placeholder="doctor@clinicare.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="label">Phone Number *</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="tel"
              required
              className="input pl-10"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="label">Specialty *</label>
          <div className="relative">
            <Stethoscope className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              required
              className="input pl-10"
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
            >
              <option value="">Select Specialty</option>
              <option>Cardiologist</option>
              <option>Neurologist</option>
              <option>Pediatrician</option>
              <option>Dermatologist</option>
              <option>Orthopedic</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label">Experience (Years) *</label>
          <div className="relative">
            <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="number"
              required
              className="input pl-10"
              placeholder="Years of experience"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="label">Consultation Fee (₹) *</label>
          <input
            type="number"
            required
            className="input"
            placeholder="Consultation fee"
            value={formData.consultationFee}
            onChange={(e) => setFormData({ ...formData, consultationFee: e.target.value })}
          />
        </div>
        <div className="col-span-2">
          <label className="label">Qualifications *</label>
          <textarea
            required
            className="input"
            rows="3"
            placeholder="MBBS, MD, DM..."
            value={formData.qualification}
            onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Availability</label>
          <select
            className="input"
            value={formData.availability}
            onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
          >
            <option value="available">Available</option>
            <option value="busy">Busy</option>
            <option value="on-leave">On Leave</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-end gap-3 pt-4">
        <Button variant="outline" type="button" onClick={onSuccess}>Cancel</Button>
        <Button type="submit">Add Doctor</Button>
      </div>
    </form>
  );
};

export default DoctorForm;