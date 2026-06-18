import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Stethoscope, LogIn, ChevronDown, Copy, Check } from 'lucide-react';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDemoCredentials, setShowDemoCredentials] = useState(false);
  const [demoCredentials, setDemoCredentials] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  // Fetch demo credentials from db.json
  useEffect(() => {
    const fetchDemoCredentials = async () => {
      try {
        const response = await fetch('/db.json');
        const data = await response.json();
        setDemoCredentials(data.demoCredentials || []);
      } catch (error) {
        // Fallback demo credentials if db.json is not available
        setDemoCredentials([
          { id: 1, role: 'Admin', email: 'admin@clinicare.com', password: 'admin123', name: 'Admin User' },
          { id: 2, role: 'Doctor', email: 'doctor@clinicare.com', password: 'doctor123', name: 'Dr. John Smith' },
          { id: 3, role: 'Receptionist', email: 'receptionist@clinicare.com', password: 'receptionist123', name: 'Sarah Johnson' },
          { id: 4, role: 'Lab Technician', email: 'lab@clinicare.com', password: 'lab123', name: 'Mike Davis' },
          { id: 5, role: 'Nurse', email: 'nurse@clinicare.com', password: 'nurse123', name: 'Emma Wilson' }
        ]);
      }
    };
    fetchDemoCredentials();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Check against demo credentials
    const matchedCredential = demoCredentials.find(
      cred => cred.email === formData.email && cred.password === formData.password
    );

    setTimeout(() => {
      if (matchedCredential) {
        localStorage.setItem('token', 'demo-token-' + matchedCredential.id);
        localStorage.setItem('user', JSON.stringify({ 
          name: matchedCredential.name, 
          role: matchedCredential.role.toLowerCase(),
          email: matchedCredential.email,
          id: matchedCredential.id
        }));
        toast.success(`Welcome, ${matchedCredential.name}!`);
        navigate('/');
      } else {
        toast.error('Invalid email or password');
      }
      setLoading(false);
    }, 800);
  };

  const handleUseDemoCredential = (credential) => {
    setFormData({
      ...formData,
      email: credential.email,
      password: credential.password
    });
    toast.success(`Demo credentials for ${credential.role} loaded`);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
              <Stethoscope className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold">ClinicCare</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
          <p className="text-lg text-white/80 mb-8">
            Access your clinic management dashboard to manage patients, 
            appointments, and more.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-white/80">
              <div className="w-1 h-8 bg-white/40 rounded-full" />
              <span>Complete Patient Management</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <div className="w-1 h-8 bg-white/40 rounded-full" />
              <span>Smart Appointment Scheduling</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <div className="w-1 h-8 bg-white/40 rounded-full" />
              <span>Real-time Analytics & Reports</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-8 text-white/40 text-sm">
          © 2024 ClinicCare. All rights reserved.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md max-h-[90vh] overflow-y-auto">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">ClinicCare</span>
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Sign In</h2>
            <p className="text-gray-500 mt-2">Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  required
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="admin@clinicare.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Eye className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
            </div>

            <Button
              type="submit"
              className="w-full py-2.5"
              loading={loading}
              icon={<LogIn className="w-4 h-4" />}
            >
              Sign In
            </Button>
          </form>

          {/* Demo Credentials Section */}
          <div className="mt-8 border-t pt-6">
            <button
              type="button"
              onClick={() => setShowDemoCredentials(!showDemoCredentials)}
              className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
            >
              <span className="text-sm font-medium text-blue-900">Demo Credentials</span>
              <ChevronDown 
                className={`w-4 h-4 text-blue-600 transition-transform ${showDemoCredentials ? 'rotate-180' : ''}`}
              />
            </button>

            {showDemoCredentials && (
              <div className="mt-4 space-y-3">
                {demoCredentials.map((credential, index) => (
                  <div key={credential.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-600 mb-1">
                          {credential.role}
                        </p>
                        <p className="text-xs text-gray-700 font-mono">
                          {credential.email}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(credential.email, `email-${index}`)}
                        className="ml-2 p-1 hover:bg-gray-200 rounded"
                        title="Copy email"
                      >
                        {copiedIndex === `email-${index}` ? (
                          <Check className="w-3 h-3 text-green-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-gray-400" />
                        )}
                      </button>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs text-gray-700 font-mono">
                        {credential.password}
                      </p>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(credential.password, `pwd-${index}`)}
                        className="ml-2 p-1 hover:bg-gray-200 rounded"
                        title="Copy password"
                      >
                        {copiedIndex === `pwd-${index}` ? (
                          <Check className="w-3 h-3 text-green-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-gray-400" />
                        )}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUseDemoCredential(credential)}
                      className="w-full text-xs py-2 px-3 bg-primary-100 hover:bg-primary-200 text-primary-700 rounded font-medium transition-colors"
                    >
                      Use This Credential
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
