import { useState, useEffect, useCallback } from 'react';
import { Calendar as CalendarIcon, List, Plus, Search, Filter, ChevronLeft, ChevronRight, X, Trash2, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { appointmentService } from '../services/appointmentService';
import BookAppointmentStepper from '../components/appointments/BookAppointmentStepper';

const Appointments = () => {
  const [view, setView] = useState('list');
  const [showBookDrawer, setShowBookDrawer] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalAppointments, setTotalAppointments] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0
  });
  const [pageSize] = useState(10);
  
  // Sorting state
  const [sortField, setSortField] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc'); // desc = newest first
  
  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarAppointments, setCalendarAppointments] = useState([]);
  const [loadingCalendar, setLoadingCalendar] = useState(false);

  // Fetch appointments from API with sorting
  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm || undefined,
        status: filterStatus !== 'all' ? filterStatus : undefined,
        sortBy: sortField,
        sortOrder: sortOrder
      };
      
      const response = await appointmentService.getAll(params);
      if (response.success) {
        setAppointments(response.data);
        setTotalPages(response.pagination?.pages || 1);
        setTotalAppointments(response.pagination?.total || 0);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, filterStatus, sortField, sortOrder]);

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await appointmentService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Fetch all appointments for calendar view
  const fetchCalendarAppointments = useCallback(async () => {
    setLoadingCalendar(true);
    try {
      const startDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
      const endDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
      
      const params = {
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
        limit: 200
      };
      
      const response = await appointmentService.getAll(params);
      if (response.success) {
        setCalendarAppointments(response.data);
      }
    } catch (error) {
      console.error('Error fetching calendar appointments:', error);
    } finally {
      setLoadingCalendar(false);
    }
  }, [currentMonth]);

  useEffect(() => {
    fetchAppointments();
    fetchStats();
  }, [fetchAppointments]);

  // Fetch calendar data when month changes
  useEffect(() => {
    if (view === 'calendar') {
      fetchCalendarAppointments();
    }
  }, [view, currentMonth, fetchCalendarAppointments]);

  // Handle search with debounce
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (currentPage !== 1) {
        setCurrentPage(1);
      } else {
        fetchAppointments();
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchTerm, filterStatus, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const getSortIcon = (field) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3 h-3 ml-1 inline" />;
    }
    return sortOrder === 'asc' ? 
      <ArrowUp className="w-3 h-3 ml-1 inline" /> : 
      <ArrowDown className="w-3 h-3 ml-1 inline" />;
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const response = await appointmentService.updateStatus(id, status);
      if (response.success) {
        toast.success(`Appointment ${status}`);
        fetchAppointments();
        fetchStats();
        if (view === 'calendar') {
          fetchCalendarAppointments();
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      try {
        const response = await appointmentService.delete(id);
        if (response.success) {
          toast.success('Appointment deleted successfully');
          fetchAppointments();
          fetchStats();
          if (view === 'calendar') {
            fetchCalendarAppointments();
          }
        }
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete appointment');
      }
    }
  };

  const handleBookingSuccess = () => {
    setShowBookDrawer(false);
    fetchAppointments();
    fetchStats();
    if (view === 'calendar') {
      fetchCalendarAppointments();
    }
    toast.success('Appointment booked successfully');
  };

  const getStatusBadge = (status) => {
    const badges = {
      confirmed: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      completed: 'bg-blue-100 text-blue-700',
      cancelled: 'bg-red-100 text-red-700',
      'no-show': 'bg-gray-100 text-gray-700'
    };
    return badges[status] || badges.pending;
  };

  // Calendar helpers
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({ date: prevDate, isCurrentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ date: new Date(year, month, i), isCurrentMonth: true });
    }
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const nextDate = new Date(year, month + 1, i);
      days.push({ date: nextDate, isCurrentMonth: false });
    }
    return days;
  };

  const getAppointmentsForDate = (date) => {
    return calendarAppointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate.toDateString() === date.toDateString();
    });
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
    setSelectedDate(new Date());
  };

  const days = getDaysInMonth(currentMonth);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>
          <p className="text-gray-500 mt-1">Schedule and manage patient appointments</p>
        </div>
        <button 
          onClick={() => setShowBookDrawer(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Book Appointment
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-3 border">
          <p className="text-xs text-gray-500">Total</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-3 border">
          <p className="text-xs text-gray-500">Today</p>
          <p className="text-2xl font-bold text-blue-600">{stats.today}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-3 border">
          <p className="text-xs text-gray-500">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-3 border">
          <p className="text-xs text-gray-500">Confirmed</p>
          <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-3 border">
          <p className="text-xs text-gray-500">Completed</p>
          <p className="text-2xl font-bold text-purple-600">{stats.completed}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-3 border">
          <p className="text-xs text-gray-500">Cancelled</p>
          <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
        </div>
      </div>

      {/* View Toggle & Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 border mb-6">
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="flex gap-2">
            <button
              onClick={() => setView('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                view === 'list' 
                  ? 'bg-primary-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <List className="w-4 h-4" />
              List View
            </button>
            <button
              onClick={() => setView('calendar')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                view === 'calendar' 
                  ? 'bg-primary-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              Calendar View
            </button>
          </div>

          {view === 'list' && (
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by patient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-3 py-2 border rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* List View */}
      {view === 'list' && (
        <>
          {loading ? (
            <div className="bg-white rounded-xl shadow-sm border p-12">
              <div className="flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            </div>
          ) : appointments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
              <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600">No appointments found</h3>
              <p className="text-gray-400 mt-1">Try adjusting your search or book a new appointment</p>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th 
                          onClick={() => handleSort('patientId.name')}
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                        >
                          Patient {getSortIcon('patientId.name')}
                        </th>
                        <th 
                          onClick={() => handleSort('doctorId.name')}
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                        >
                          Doctor {getSortIcon('doctorId.name')}
                        </th>
                        <th 
                          onClick={() => handleSort('date')}
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                        >
                          Date & Time {getSortIcon('date')}
                        </th>
                        <th 
                          onClick={() => handleSort('type')}
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                        >
                          Type {getSortIcon('type')}
                        </th>
                        <th 
                          onClick={() => handleSort('status')}
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:text-gray-700"
                        >
                          Status {getSortIcon('status')}
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {appointments.map((apt) => (
                        <tr key={apt._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div>
                              <p className="font-medium text-gray-800">{apt.patientId?.name}</p>
                              <p className="text-xs text-gray-400">ID: {apt.patientId?._id?.slice(-6)}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div>
                              <p className="text-gray-800">{apt.doctorId?.name}</p>
                              <p className="text-xs text-gray-400">{apt.doctorId?.specialty}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-medium">{new Date(apt.date).toLocaleDateString()}</p>
                            <p className="text-xs text-gray-500">{apt.time}</p>
                          </td>
                          <td className="px-4 py-3">
                            <span className="capitalize text-sm">{apt.type}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(apt.status)}`}>
                              {apt.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <select
                                value={apt.status}
                                onChange={(e) => handleStatusUpdate(apt._id, e.target.value)}
                                className="text-xs border rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                              <button
                                onClick={() => handleDelete(apt._id)}
                                className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-4">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>
                  <span className="px-3 py-1 text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* Calendar View - FIXED VERSION */}
      {view === 'calendar' && (
        <div className="bg-white rounded-xl shadow-sm border">
          {/* Calendar Header */}
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-lg font-semibold">
              {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={goToToday}
                className="px-3 py-1 text-sm border rounded-lg hover:bg-gray-50"
              >
                Today
              </button>
              <button
                onClick={goToPreviousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="p-4">
            {loadingCalendar ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <>
                {/* Week Days Header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {weekDays.map(day => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {days.map((day, idx) => {
                    const dayAppointments = getAppointmentsForDate(day.date);
                    const isSelected = day.date.toDateString() === selectedDate.toDateString();
                    const isToday = day.date.toDateString() === new Date().toDateString();
                    const hasAppointments = dayAppointments.length > 0;
                    
                    return (
                      <div
                        key={idx}
                        onClick={() => setSelectedDate(day.date)}
                        className={`
                          min-h-[100px] p-2 border rounded-lg cursor-pointer transition-all
                          ${!day.isCurrentMonth ? 'bg-gray-50 text-gray-400' : 'bg-white'}
                          ${isSelected ? 'ring-2 ring-primary-500 border-primary-500' : 'hover:border-primary-300'}
                          ${isToday && !isSelected ? 'border-primary-300 bg-primary-50' : ''}
                          ${hasAppointments && !isSelected ? 'bg-primary-50/30' : ''}
                        `}
                      >
                        <div className="flex justify-between items-start">
                          <span className={`
                            text-sm font-medium w-6 h-6 flex items-center justify-center rounded-full
                            ${isToday ? 'bg-primary-600 text-white' : ''}
                          `}>
                            {day.date.getDate()}
                          </span>
                          {hasAppointments && (
                            <span className="text-xs bg-primary-100 text-primary-600 px-1.5 py-0.5 rounded-full">
                              {dayAppointments.length}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 space-y-1">
                          {dayAppointments.slice(0, 2).map(apt => (
                            <div
                              key={apt._id}
                              className="text-xs p-1 rounded bg-primary-100 truncate cursor-pointer hover:bg-primary-200"
                              title={`${apt.time} - ${apt.patientId?.name}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                // You can add view appointment detail here
                              }}
                            >
                              {apt.time} - {apt.patientId?.name?.split(' ')[0]}
                            </div>
                          ))}
                          {dayAppointments.length > 2 && (
                            <div className="text-xs text-gray-400">
                              +{dayAppointments.length - 2} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Selected Date Appointments */}
          {getAppointmentsForDate(selectedDate).length > 0 && (
            <div className="border-t p-4">
              <h3 className="font-semibold mb-3">
                Appointments for {selectedDate.toLocaleDateString()}
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {getAppointmentsForDate(selectedDate).map(apt => (
                  <div key={apt._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{apt.patientId?.name}</p>
                      <p className="text-sm text-gray-500">{apt.time} - {apt.doctorId?.name} ({apt.doctorId?.specialty})</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(apt.status)}`}>
                        {apt.status}
                      </span>
                      <select
                        value={apt.status}
                        onChange={(e) => handleStatusUpdate(apt._id, e.target.value)}
                        className="text-xs border rounded px-2 py-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No appointments message */}
          {getAppointmentsForDate(selectedDate).length === 0 && (
            <div className="border-t p-4 text-center text-gray-500">
              No appointments scheduled for {selectedDate.toLocaleDateString()}
            </div>
          )}
        </div>
      )}

      {/* Book Appointment Drawer */}
      {showBookDrawer && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white">
              <h2 className="text-xl font-semibold">Book New Appointment</h2>
              <button onClick={() => setShowBookDrawer(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <BookAppointmentStepper onSuccess={handleBookingSuccess} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;