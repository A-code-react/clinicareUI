import { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { Save, User, Lock, Building, Bell, Shield, Camera, Eye, EyeOff, Users, Clock, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { settingsService } from '../services/settingsService';

const Settings = () => {
  const { user, updateUser } = useAuth();
  const userRole = user?.role || 'receptionist';
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('profile');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Role-based tabs configuration
  const getTabs = () => {
    const commonTabs = [
      { id: 'profile', label: 'Profile', icon: User, roles: ['admin', 'doctor', 'receptionist'] },
      { id: 'security', label: 'Security', icon: Lock, roles: ['admin', 'doctor', 'receptionist'] },
      { id: 'notifications', label: 'Notifications', icon: Bell, roles: ['admin', 'doctor', 'receptionist'] },
    ];

    const roleSpecificTabs = {
      admin: [
        { id: 'clinic', label: 'Clinic Details', icon: Building, roles: ['admin'] },
        { id: 'roles', label: 'Roles & Permissions', icon: Shield, roles: ['admin'] },
      ],
      doctor: [],
      receptionist: [],
    };

    const roleTabs = roleSpecificTabs[userRole] || [];
    return [...commonTabs, ...roleTabs];
  };

  const tabs = getTabs();

  // Profile state
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    department: user?.department || 'General',
  });

  // Security state
  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Clinic Details state
  const [clinic, setClinic] = useState({
    clinicName: '',
    registrationNo: '',
    gstNo: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    website: '',
  });

  // Notifications state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    appointmentReminders: true,
    paymentAlerts: true,
    prescriptionAlerts: true,
    labReportReady: true,
    reminderTime: '15',
  });

  // Users list state (Admin only)
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);

  // Load data on component mount
  useEffect(() => {
    loadSettingsData();
  }, []);

  const loadSettingsData = async () => {
    setPageLoading(true);
    try {
      // Load notification settings
      const notifResponse = await settingsService.getNotificationSettings();
      if (notifResponse.success) {
        setNotifications(notifResponse.data);
      }

      // Load clinic settings if admin
      if (userRole === 'admin') {
        const clinicResponse = await settingsService.getClinicSettings();
        if (clinicResponse.success) {
          setClinic(clinicResponse.data);
        }

        const rolesResponse = await settingsService.getRoles();
        if (rolesResponse.success) {
          setRoles(rolesResponse.data);
        }

        const usersResponse = await settingsService.getUsers();
        if (usersResponse.success) {
          setUsers(usersResponse.data);
        }
      }
    } catch (error) {
      console.error('Error loading settings:', error);
      toast.error('Failed to load settings');
    } finally {
      setPageLoading(false);
    }
  };

  const handleProfileSave = async () => {
    setLoading(true);
    try {
      const response = await settingsService.updateProfile(profile);
      if (response.success) {
        updateUser(response.data);
        toast.success('Profile updated successfully');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSecuritySave = async () => {
    if (security.newPassword !== security.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (security.newPassword && security.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const response = await settingsService.changePassword({
        currentPassword: security.currentPassword,
        newPassword: security.newPassword,
      });
      if (response.success) {
        toast.success('Password changed successfully');
        setSecurity({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleClinicSave = async () => {
    setLoading(true);
    try {
      const response = await settingsService.updateClinicSettings(clinic);
      if (response.success) {
        toast.success('Clinic details updated successfully');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update clinic details');
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationSave = async () => {
    setLoading(true);
    try {
      const response = await settingsService.updateNotificationSettings(notifications);
      if (response.success) {
        toast.success('Notification preferences updated');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update notifications');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleSave = async () => {
    setLoading(true);
    try {
      // Bulk update roles
      for (const role of roles) {
        await settingsService.updateRolePermissions(role.id, role.permissions);
      }
      toast.success('Role permissions updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update roles');
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-96">
          <Loader className="w-8 h-8 animate-spin text-primary-600" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-500 mt-1">Manage your account and preferences</p>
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
              <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Profile Settings</h3>
                  <button className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700">
                    <Camera className="w-4 h-4" /> Change Avatar
                  </button>
                </div>
                
                <div className="flex items-center gap-6 pb-6 border-b">
                  <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary-600">
                      {profile.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold">{profile.name}</h4>
                    <p className="text-sm text-gray-500 capitalize">{userRole}</p>
                    <p className="text-xs text-gray-400">{user?.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-3 py-2 border rounded-lg bg-gray-50" 
                      value={profile.email}
                      disabled
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border rounded-lg bg-gray-50" 
                      value={profile.department}
                      disabled
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleProfileSave} loading={loading}>
                    Save Changes
                  </Button>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
                <h3 className="text-lg font-semibold">Security Settings</h3>
                
                <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium flex items-center gap-2"><Lock className="w-4 h-4" /> Change Password</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                      <div className="relative">
                        <input 
                          type={showCurrentPassword ? 'text' : 'password'} 
                          className="w-full px-3 py-2 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-primary-500" 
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
                      <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                      <div className="relative">
                        <input 
                          type={showNewPassword ? 'text' : 'password'} 
                          className="w-full px-3 py-2 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-primary-500" 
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
                      <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                      <div className="relative">
                        <input 
                          type={showConfirmPassword ? 'text' : 'password'} 
                          className="w-full px-3 py-2 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-primary-500" 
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

                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleSecuritySave} loading={loading}>
                    Update Password
                  </Button>
                </div>
              </div>
            )}

            {/* Clinic Details - Admin only */}
            {activeTab === 'clinic' && userRole === 'admin' && (
              <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Clinic Details</h3>
                  <button className="flex items-center gap-2 text-sm text-primary-600">
                    <Camera className="w-4 h-4" /> Upload Logo
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Clinic/Hospital Name</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      value={clinic.clinicName}
                      onChange={(e) => setClinic({ ...clinic, clinicName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Registration Number</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      value={clinic.registrationNo}
                      onChange={(e) => setClinic({ ...clinic, registrationNo: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      value={clinic.gstNo}
                      onChange={(e) => setClinic({ ...clinic, gstNo: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      rows="2"
                      value={clinic.address}
                      onChange={(e) => setClinic({ ...clinic, address: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input 
                      type="text" 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      value={clinic.city}
                      onChange={(e) => setClinic({ ...clinic, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" 
                      value={clinic.phone}
                      onChange={(e) => setClinic({ ...clinic, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleClinicSave} loading={loading}>
                    Save Clinic Details
                  </Button>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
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
                      <label className="block text-sm font-medium text-gray-700 mb-1">Reminder Time (minutes before appointment)</label>
                      <select 
                        className="w-48 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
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
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleNotificationSave} loading={loading}>
                    Save Preferences
                  </Button>
                </div>
              </div>
            )}

            {/* Roles & Permissions - Admin only */}
            {activeTab === 'roles' && userRole === 'admin' && (
              <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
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
                  <Button icon={<Save className="w-4 h-4" />} onClick={handleRoleSave} loading={loading}>
                    Save Role Changes
                  </Button>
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