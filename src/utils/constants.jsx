// API Endpoints
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  PATIENTS: {
    LIST: '/patients',
    CREATE: '/patients',
    UPDATE: (id) => `/patients/${id}`,
    DELETE: (id) => `/patients/${id}`,
    DETAILS: (id) => `/patients/${id}`,
  },
  DOCTORS: {
    LIST: '/doctors',
    CREATE: '/doctors',
    UPDATE: (id) => `/doctors/${id}`,
    DELETE: (id) => `/doctors/${id}`,
  },
  APPOINTMENTS: {
    LIST: '/appointments',
    CREATE: '/appointments',
    UPDATE: (id) => `/appointments/${id}`,
    DELETE: (id) => `/appointments/${id}`,
    AVAILABLE_SLOTS: '/appointments/slots',
  },
  BILLING: {
    INVOICES: '/billing/invoices',
    CREATE: '/billing/invoices',
    PAYMENT: '/billing/payments',
  },
  REPORTS: {
    DASHBOARD: '/reports/dashboard',
    REVENUE: '/reports/revenue',
    PATIENTS: '/reports/patients',
  },
};

// App Constants
export const APP_NAME = 'ClinicCare';
export const APP_VERSION = '1.0.0';

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  RECEPTIONIST: 'receptionist',
};

// Appointment Status
export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no-show',
};

// Payment Status
export const PAYMENT_STATUS = {
  PAID: 'paid',
  PENDING: 'pending',
  OVERDUE: 'overdue',
  REFUNDED: 'refunded',
};

// Blood Groups
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

// Genders
export const GENDERS = ['Male', 'Female', 'Other'];

// Departments/Specialties
export const SPECIALTIES = [
  'Cardiologist',
  'Neurologist',
  'Pediatrician',
  'Dermatologist',
  'Orthopedic',
  'Gynecologist',
  'Ophthalmologist',
  'ENT Specialist',
  'General Physician',
];

// Time Slots
export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM',
];

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 25, 50, 100];

// Date Formats
export const DATE_FORMAT = 'YYYY-MM-DD';
export const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';
export const DISPLAY_DATE_FORMAT = 'MMM DD, YYYY';
export const DISPLAY_DATETIME_FORMAT = 'MMM DD, YYYY hh:mm A';

// Chart Colors
export const CHART_COLORS = {
  primary: '#2563eb',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
  purple: '#8b5cf6',
  pink: '#ec4899',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// Regex Patterns
export const PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[0-9]{10}$/,
  PINCODE: /^[1-9][0-9]{5}$/,
  PAN: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
};

// Toast Messages
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGIN_FAILED: 'Login failed. Please try again.',
  REGISTER_SUCCESS: 'Registration successful!',
  REGISTER_FAILED: 'Registration failed.',
  SAVE_SUCCESS: 'Saved successfully!',
  SAVE_FAILED: 'Failed to save. Please try again.',
  DELETE_SUCCESS: 'Deleted successfully!',
  DELETE_FAILED: 'Failed to delete.',
  COPY_SUCCESS: 'Copied to clipboard!',
};

// Navigation Menu Items (by role)
export const NAVIGATION_ITEMS = {
  admin: [
    { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/doctors', label: 'Doctors', icon: 'Stethoscope' },
    { path: '/patients', label: 'Patients', icon: 'Users' },
    { path: '/appointments', label: 'Appointments', icon: 'Calendar' },
    { path: '/prescriptions', label: 'Prescriptions', icon: 'FileText' },
    { path: '/lab-tests', label: 'Lab Tests', icon: 'FlaskConical' },
    { path: '/billing', label: 'Billing', icon: 'CreditCard' },
    { path: '/rooms', label: 'Rooms', icon: 'Bed' },
    { path: '/reports', label: 'Reports', icon: 'BarChart3' },
    { path: '/settings', label: 'Settings', icon: 'Settings' },
  ],
  doctor: [
    { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/patients', label: 'Patients', icon: 'Users' },
    { path: '/appointments', label: 'Appointments', icon: 'Calendar' },
    { path: '/prescriptions', label: 'Prescriptions', icon: 'FileText' },
  ],
  receptionist: [
    { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/patients', label: 'Patients', icon: 'Users' },
    { path: '/appointments', label: 'Appointments', icon: 'Calendar' },
    { path: '/billing', label: 'Billing', icon: 'CreditCard' },
  ],
};