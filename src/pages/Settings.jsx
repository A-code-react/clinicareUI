import { useState } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { Save, User, Lock, Building, Bell, Shield, Camera, Eye, EyeOff, Users, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = ({ userRole = 'admin' }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ✅ Define tabs array here (this was missing)
  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'clinic', label: 'Clinic Details', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'roles', label: 'Roles & Permissions', icon: Shield },
  ];

  // Profile state
  const [profile, setProfile] = useState({
    fullName: 'Dr. Sarah Smith',
    email: 'sarah@clinicare.com',
    phone: '+91 98765 43210',
    role: 'Admin',
    department: 'Administration',
    employeeId: 'EMP001',
    joinDate: '2020-01-15',
    avatar: null,
  });

  // Security state
  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorAuth: false,
    sessionTimeout: '30',
    loginNotifications: true,
  });

  // Clinic Details state
  const [clinic, setClinic] = useState({
    clinicName: 'ClinicCare Multispecialty Hospital',
    registrationNo: 'MH123456789',
    gstNo: '27AAACC1234D1Z',
    email: 'info@clinicare.com',
    phone: '+91 98765 43210',
    alternatePhone: '+91 98765 43211',
    address: '123 Healthcare Ave, Medical District, Mumbai - 400001',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    country: 'India',
    website: 'www.clinicare.com',
    establishedYear: '2015',
    licenseNo: 'LIC/MH/2020/12345',
    logo: null,
  });

  // Notifications state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: true,
    appointmentReminders: true,
    paymentAlerts: true,
    prescriptionAlerts: true,
    labReportReady: true,
    marketingEmails: false,
    weeklyDigest: true,
    reminderTime: '15',
  });

  // Roles & Permissions state
  const [roles, setRoles] = useState([
    { id: 1, name: 'Admin', description: 'Full access to all features', permissions: ['all'], userCount: 2 },
    { id: 2, name: 'Doctor', description: 'Access to patients, appointments, prescriptions', permissions: ['view_patients', 'edit_patients', 'view_appointments', 'edit_appointments', 'view_prescriptions', 'edit_prescriptions'], userCount: 15 },
    { id: 3, name: 'Receptionist', description: 'Access to patients, appointments, billing', permissions: ['view_patients', 'edit_patients', 'view_appointments', 'edit_appointments', 'view_billing', 'create_billing'], userCount: 5 },
    { id: 4, name: 'Lab Technician', description: 'Access to lab tests and results', permissions: ['view_lab_tests', 'edit_lab_tests', 'view_reports'], userCount: 8 },
    { id: 5, name: 'Pharmacist', description: 'Access to prescriptions and medicines', permissions: ['view_prescriptions', 'edit_prescriptions', 'view_inventory'], userCount: 4 },
  ]);

  const handleProfileSave = () => {
    toast.success('Profile updated successfully');
    console.log('Profile data:', profile);
  };

  const handleSecuritySave = () => {
    if (security.newPassword !== security.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (security.newPassword && security.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    toast.success('Security settings updated');
    setSecurity({ ...security, currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleClinicSave = () => {
    toast.success('Clinic details updated successfully');
    console.log('Clinic data:', clinic);
  };

  const handleNotificationSave = () => {
    toast.success('Notification preferences updated');
    console.log('Notification settings:', notifications);
  };

  const handleRoleSave = () => {
    toast.success('Role permissions updated');
  };

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-500 mt-1">Manage your account and clinic preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Tabs */}
          <div className="w-full lg:w-64 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 w-full px-4 py-2 rounded-lg text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <div className="card space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Profile Settings</h3>
                  <button className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700">
                    <Camera className="w-4 h-4" /> Change Avatar
                  </button>
                </div>
                
                <div className="flex items-center gap-6 pb-6 border-b">
                  <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="w-10 h-10 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{profile.fullName}</h4>
                    <p className="text-sm text-gray-500">{profile.role} • {profile.department}</p>
                    <p className="text-xs text-gray-400">Employee ID: {profile.employeeId} • Joined: {profile.joinDate}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Full Name</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input 
                      type="email" 
                      className="input" 
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Phone</label>
                    <input 
                      type="tel" 
                      className="input" 
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Department</label>
                    <input 
                      type="text" 
                      className="input bg-gray-50" 
                      value={profile.department}
                      disabled
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleProfileSave}>Save Changes</Button>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="card space-y-6">
                <h3 className="text-lg font-semibold">Security Settings</h3>
                
                <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium flex items-center gap-2"><Lock className="w-4 h-4" /> Change Password</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Current Password</label>
                      <div className="relative">
                        <input 
                          type={showCurrentPassword ? 'text' : 'password'} 
                          className="input pr-10" 
                          value={security.currentPassword}
                          onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                          placeholder="Enter current password"
                        />
                        <button 
                          type="button"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        >
                          {showCurrentPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                        </button>
                      </div>
                    </div>
                    <div></div>
                    <div>
                      <label className="label">New Password</label>
                      <div className="relative">
                        <input 
                          type={showNewPassword ? 'text' : 'password'} 
                          className="input pr-10" 
                          value={security.newPassword}
                          onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                          placeholder="Enter new password"
                        />
                        <button 
                          type="button"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
                    </div>
                    <div>
                      <label className="label">Confirm New Password</label>
                      <div className="relative">
                        <input 
                          type={showConfirmPassword ? 'text' : 'password'} 
                          className="input pr-10" 
                          value={security.confirmPassword}
                          onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
                          placeholder="Confirm new password"
                        />
                        <button 
                          type="button"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={security.twoFactorAuth}
                      onChange={(e) => setSecurity({ ...security, twoFactorAuth: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>

                <div className="space-y-4 p-4 border rounded-lg">
                  <h4 className="font-medium flex items-center gap-2"><Clock className="w-4 h-4" /> Session Settings</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Session Timeout (minutes)</label>
                      <select 
                        className="input"
                        value={security.sessionTimeout}
                        onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                      >
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="45">45 minutes</option>
                        <option value="60">60 minutes</option>
                      </select>
                    </div>
                    <div className="flex items-center h-full">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="w-4 h-4" 
                          checked={security.loginNotifications}
                          onChange={(e) => setSecurity({ ...security, loginNotifications: e.target.checked })}
                        />
                        <span className="text-sm">Send email notification on new login</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleSecuritySave}>Save Security Settings</Button>
                </div>
              </div>
            )}

            {/* Clinic Details */}
            {activeTab === 'clinic' && (
              <div className="card space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Clinic Details</h3>
                  <button className="flex items-center gap-2 text-sm text-primary-600">
                    <Camera className="w-4 h-4" /> Upload Logo
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="label">Clinic/Hospital Name</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.clinicName}
                      onChange={(e) => setClinic({ ...clinic, clinicName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Registration Number</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.registrationNo}
                      onChange={(e) => setClinic({ ...clinic, registrationNo: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">GST Number</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.gstNo}
                      onChange={(e) => setClinic({ ...clinic, gstNo: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">License Number</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.licenseNo}
                      onChange={(e) => setClinic({ ...clinic, licenseNo: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Established Year</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.establishedYear}
                      onChange={(e) => setClinic({ ...clinic, establishedYear: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="label">Address</label>
                    <textarea 
                      className="input" 
                      rows="2"
                      value={clinic.address}
                      onChange={(e) => setClinic({ ...clinic, address: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">City</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.city}
                      onChange={(e) => setClinic({ ...clinic, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">State</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.state}
                      onChange={(e) => setClinic({ ...clinic, state: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Pincode</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.pincode}
                      onChange={(e) => setClinic({ ...clinic, pincode: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Country</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.country}
                      onChange={(e) => setClinic({ ...clinic, country: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Phone Number</label>
                    <input 
                      type="tel" 
                      className="input" 
                      value={clinic.phone}
                      onChange={(e) => setClinic({ ...clinic, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Alternate Phone</label>
                    <input 
                      type="tel" 
                      className="input" 
                      value={clinic.alternatePhone}
                      onChange={(e) => setClinic({ ...clinic, alternatePhone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input 
                      type="email" 
                      className="input" 
                      value={clinic.email}
                      onChange={(e) => setClinic({ ...clinic, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Website</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={clinic.website}
                      onChange={(e) => setClinic({ ...clinic, website: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleClinicSave}>Save Clinic Details</Button>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="card space-y-6">
                <h3 className="text-lg font-semibold">Notification Preferences</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-gray-500">Receive notifications via email</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={notifications.emailNotifications}
                        onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">SMS Notifications</p>
                      <p className="text-sm text-gray-500">Receive notifications via SMS</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={notifications.smsNotifications}
                        onChange={(e) => setNotifications({ ...notifications, smsNotifications: e.target.checked })}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="border-t pt-4 mt-2">
                    <h4 className="font-medium mb-3">Alert Preferences</h4>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4" checked={notifications.appointmentReminders} onChange={(e) => setNotifications({ ...notifications, appointmentReminders: e.target.checked })} />
                        <span className="text-sm">Appointment Reminders</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4" checked={notifications.paymentAlerts} onChange={(e) => setNotifications({ ...notifications, paymentAlerts: e.target.checked })} />
                        <span className="text-sm">Payment Alerts</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4" checked={notifications.prescriptionAlerts} onChange={(e) => setNotifications({ ...notifications, prescriptionAlerts: e.target.checked })} />
                        <span className="text-sm">Prescription Alerts</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4" checked={notifications.labReportReady} onChange={(e) => setNotifications({ ...notifications, labReportReady: e.target.checked })} />
                        <span className="text-sm">Lab Report Ready</span>
                      </label>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div>
                      <label className="label">Reminder Time (minutes before appointment)</label>
                      <select 
                        className="input w-48"
                        value={notifications.reminderTime}
                        onChange={(e) => setNotifications({ ...notifications, reminderTime: e.target.value })}
                      >
                        <option value="15">15 minutes before</option>
                        <option value="30">30 minutes before</option>
                        <option value="45">45 minutes before</option>
                        <option value="60">1 hour before</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleNotificationSave}>Save Preferences</Button>
                </div>
              </div>
            )}

            {/* Roles & Permissions */}
            {activeTab === 'roles' && userRole === 'admin' && (
              <div className="card space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Role & Permission Management</h3>
                  <Button size="sm">+ Add New Role</Button>
                </div>
                
                <div className="space-y-3">
                  {roles.map((role) => (
                    <div key={role.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary-600" />
                          <p className="font-medium">{role.name}</p>
                          <span className="text-xs text-gray-400">({role.userCount} users)</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{role.description}</p>
                      </div>
                      <Button variant="outline" size="sm">Edit Permissions</Button>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> Changes to role permissions will affect all users in that role immediately.
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleRoleSave}>Save Role Changes</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;