import { useState, useEffect, useMemo, useCallback } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import Drawer from '../components/common/Drawer';
import { Bed, Plus, Search, User, Filter, X, DollarSign, Activity, Loader, Eye, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { roomService } from '../services/roomService';
import { patientService } from '../services/patientService';

const Rooms = ({ userRole = 'admin' }) => {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState([]);
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);
  const [showAssignDrawer, setShowAssignDrawer] = useState(false);
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const [patientRoomInfo, setPatientRoomInfo] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    occupied: 0,
    dailyRevenue: 0,
  });
  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [editForm, setEditForm] = useState({
    type: '',
    floor: '',
    pricePerDay: '',
    amenities: [],
  });

  // Add Room Form State
  const [addForm, setAddForm] = useState({
    roomNumber: '',
    type: 'General Ward',
    floor: 1,
    pricePerDay: '',
    amenities: [],
  });

  // Assign form state
  const [assignForm, setAssignForm] = useState({
    patientId: '',
    admissionDate: new Date().toISOString().split('T')[0],
    expectedDischargeDate: '',
  });

  // Amenities options
  const amenitiesOptions = {
    'General Ward': ['Attached Bathroom', 'Nurse Call Button'],
    'Private Room': ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'],
    'ICU': ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'],
    'Deluxe Suite': ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge', 'Sofa', 'Dining Area', 'Private Balcony'],
  };

  // Fetch rooms from API
  const fetchRooms = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm || undefined,
        type: filterType !== 'all' ? filterType : undefined,
        status: filterStatus !== 'all' ? filterStatus : undefined,
      };
      
      const response = await roomService.getAll(params);
      if (response.success) {
        setRooms(response.data);
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
      toast.error('Failed to load rooms');
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, filterType, filterStatus]);

  // Fetch room statistics
  const fetchStats = async () => {
    try {
      const response = await roomService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Fetch patients for assignment dropdown
  const fetchPatients = async () => {
    try {
      const response = await patientService.getAll({ limit: 100 });
      if (response.success) {
        setPatients(response.data);
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  useEffect(() => {
    fetchRooms();
    fetchStats();
    fetchPatients();
  }, [fetchRooms]);

  // Reset to page 1 when filters change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleTypeChange = (e) => {
    setFilterType(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (e) => {
    setFilterStatus(e.target.value);
    setCurrentPage(1);
  };

  // Handle Add Room - FIXED
// Handle Add Room - WITH PROPER ERROR DISPLAY
const handleAddRoom = async () => {
  // Validate form
  if (!addForm.roomNumber || !addForm.roomNumber.trim()) {
    toast.error('Please enter a room number');
    return;
  }
  if (!addForm.pricePerDay || addForm.pricePerDay <= 0) {
    toast.error('Please enter a valid price per day');
    return;
  }

  try {
    const roomData = {
      roomNumber: addForm.roomNumber.trim(),
      type: addForm.type,
      floor: parseInt(addForm.floor),
      pricePerDay: parseInt(addForm.pricePerDay),
      amenities: amenitiesOptions[addForm.type] || [],
    };

    console.log('Sending room data:', roomData); // Debug log
    
    const response = await roomService.create(roomData);
    console.log('Response:', response); // Debug log
    
    if (response.success) {
      toast.success(`Room ${addForm.roomNumber} created successfully`);
      setAddForm({
        roomNumber: '',
        type: 'General Ward',
        floor: 1,
        pricePerDay: '',
        amenities: [],
      });
      setShowAddDrawer(false);
      fetchRooms();
      fetchStats();
    } else {
      toast.error(response.message || 'Failed to create room');
    }
  } catch (error) {
    // ✅ This is where the error should be caught
    console.error('Add room error - Full error object:', error);
    console.error('Error response:', error.response);
    console.error('Error data:', error.response?.data);
    
    // Extract error message from response
    const errorMessage = error.response?.data?.message || error.message || 'Failed to create room';
    toast.error(errorMessage);
  }
};

  // Handle View Details
  const handleViewDetails = (room) => {
    setSelectedRoom(room);
    setShowViewModal(true);
  };

  // Handle Delete Room
  const handleDeleteRoom = async (roomId, roomNumber) => {
    if (window.confirm(`Are you sure you want to delete Room ${roomNumber}?`)) {
      try {
        const response = await roomService.delete(roomId);
        if (response.success) {
          toast.success(`Room ${roomNumber} deleted successfully`);
          fetchRooms();
          fetchStats();
        }
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete room');
      }
    }
  };

  // Handle Edit Room
  const handleEditRoom = (room) => {
    setSelectedRoom(room);
    setEditForm({
      type: room.type,
      floor: room.floor,
      pricePerDay: room.pricePerDay,
      amenities: room.amenities || [],
    });
    setShowEditDrawer(true);
  };

  // Handle Update Room
  const handleUpdateRoom = async () => {
    if (!editForm.type || !editForm.floor || !editForm.pricePerDay) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      const updateData = {
        type: editForm.type,
        floor: parseInt(editForm.floor),
        pricePerDay: parseInt(editForm.pricePerDay),
        amenities: amenitiesOptions[editForm.type] || [],
      };

      const response = await roomService.update(selectedRoom._id, updateData);
      if (response.success) {
        toast.success(`Room ${selectedRoom.roomNumber} updated successfully`);
        setShowEditDrawer(false);
        setSelectedRoom(null);
        fetchRooms();
        fetchStats();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update room');
    }
  };

  const handleAssignPatient = (room) => {
    setSelectedRoom(room);
    setAssignForm({
      patientId: '',
      admissionDate: new Date().toISOString().split('T')[0],
      expectedDischargeDate: '',
    });
    setPatientRoomInfo(null);
    setShowAssignDrawer(true);
  };

  const handleDischarge = async (roomId, room) => {
    if (window.confirm(`Discharge patient from ${room.type}? This will generate a room bill.`)) {
      try {
        const response = await roomService.dischargePatient(roomId);
        if (response.success) {
          toast.success(`Patient discharged successfully. Room bill: ₹${response.data.dischargeInfo.roomBill}`);
          fetchRooms();
          fetchStats();
          
          if (response.data.dischargeInfo.roomBill > 0) {
            toast.info(`Room bill of ₹${response.data.dischargeInfo.roomBill} can be added to invoice`);
          }
        }
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to discharge patient');
      }
    }
  };

  // Check patient assignment
  const checkPatientAssignment = async (patientId) => {
    if (!patientId) return null;
    
    try {
      const response = await roomService.getAll({ 
        limit: 100,
        status: 'occupied'
      });
      
      if (response.success) {
        const existingRoom = response.data.find(room => 
          room.currentPatientId?._id === patientId || room.currentPatientId === patientId
        );
        
        if (existingRoom) {
          setPatientRoomInfo(existingRoom);
          return existingRoom;
        } else {
          setPatientRoomInfo(null);
          return null;
        }
      }
      return null;
    } catch (error) {
      console.error('Error checking patient assignment:', error);
      return null;
    }
  };

  // Handle Assign Submit
  const handleAssignSubmit = async () => {
    if (!assignForm.patientId) {
      toast.error('Please select a patient');
      return;
    }

    // Check if patient is already in another room
    const existingRoom = await checkPatientAssignment(assignForm.patientId);
    if (existingRoom) {
      toast.error(`Patient is already assigned to Room ${existingRoom.roomNumber}. Please discharge them first.`);
      return;
    }

    try {
      const response = await roomService.assignPatient(selectedRoom._id, {
        patientId: assignForm.patientId,
        admissionDate: assignForm.admissionDate,
        expectedDischargeDate: assignForm.expectedDischargeDate || null,
      });
      
      if (response.success) {
        toast.success(response.message);
        setShowAssignDrawer(false);
        setSelectedRoom(null);
        setPatientRoomInfo(null);
        setAssignForm({
          patientId: '',
          admissionDate: new Date().toISOString().split('T')[0],
          expectedDischargeDate: '',
        });
        fetchRooms();
        fetchStats();
      }
    } catch (error) {
      console.error('Assign error:', error);
      toast.error(error.response?.data?.message || 'Failed to assign patient');
    }
  };

  const getRoomTypeColor = (type) => {
    const colors = {
      'General Ward': 'bg-blue-100 text-blue-700',
      'Private Room': 'bg-purple-100 text-purple-700',
      'ICU': 'bg-red-100 text-red-700',
      'Deluxe Suite': 'bg-yellow-100 text-yellow-700',
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  const roomTypes = ['all', 'General Ward', 'Private Room', 'ICU', 'Deluxe Suite'];

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Room Management</h1>
            <p className="text-gray-500 mt-1">Manage bed allocation and room status</p>
          </div>
          <Button 
            icon={<Plus className="w-4 h-4" />} 
            onClick={() => setShowAddDrawer(true)}
          >
            Add Room
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
            <Bed className="w-6 h-6 text-primary-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{stats.total}</p>
            <p className="text-xs text-gray-500">Total Rooms</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
            <Activity className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{stats.available}</p>
            <p className="text-xs text-gray-500">Available</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
            <User className="w-6 h-6 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{stats.occupied}</p>
            <p className="text-xs text-gray-500">Occupied</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
            <DollarSign className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">₹{stats.dailyRevenue.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Daily Revenue</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by room number or patient name..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <select
              value={filterType}
              onChange={handleTypeChange}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {roomTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type}
                </option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={handleStatusChange}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-12">
            <Loader className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        )}

        {/* Rooms Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room._id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        room.status === 'available' ? 'bg-green-100' : 'bg-red-100'
                      }`}>
                        <Bed className={`w-5 h-5 ${
                          room.status === 'available' ? 'text-green-600' : 'text-red-600'
                        }`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Room {room.roomNumber}</h3>
                        <p className="text-sm text-gray-500">{room.type}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        room.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {room.status}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoomTypeColor(room.type)}`}>
                        Floor {room.floor}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    {room.currentPatientId ? (
                      <>
                        <div className="flex items-center gap-2 text-sm">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">{room.currentPatientName}</span>
                        </div>
                        {room.admissionDate && (
                          <div className="text-xs text-gray-400 mt-1">
                            Admitted: {new Date(room.admissionDate).toLocaleDateString()}
                          </div>
                        )}
                        <div className="mt-2 flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => handleDischarge(room._id, room)}
                          >
                            Discharge
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => handleViewDetails(room)}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </>
                    ) : (
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1" 
                          onClick={() => handleAssignPatient(room)}
                        >
                          Assign Patient
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => handleViewDetails(room)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                      </div>
                    )}
                    <div className="mt-2 text-sm text-gray-500 flex justify-between">
                      <span>Rate: ₹{room.pricePerDay}/day</span>
                      <span className="text-xs">Floor {room.floor}</span>
                    </div>
                    {/* Action buttons for admin */}
                    {userRole === 'admin' && (
                      <div className="mt-2 pt-2 border-t flex justify-end gap-2">
                        <button
                          onClick={() => handleEditRoom(room)}
                          className="text-xs text-blue-600 hover:text-blue-700"
                        >
                          <Edit className="w-3 h-3 inline mr-1" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteRoom(room._id, room.roomNumber)}
                          className="text-xs text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-3 h-3 inline mr-1" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && rooms.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={pagination.pages || 1}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            onPageSizeChange={(newSize) => {
              setPageSize(newSize);
              setCurrentPage(1);
            }}
            totalItems={pagination.total || rooms.length}
            showPageSize={true}
            pageSizeOptions={[9, 18, 27, 36]}
            showFirstLast={true}
            showTotal={true}
          />
        )}

        {/* No results */}
        {!loading && rooms.length === 0 && (
          <div className="text-center py-12">
            <Bed className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">No rooms found</h3>
            <p className="text-gray-400 mt-1">Try adjusting your search or add a new room</p>
            <Button className="mt-4" onClick={() => setShowAddDrawer(true)}>
              <Plus className="w-4 h-4 mr-1" /> Add First Room
            </Button>
          </div>
        )}
      </div>

      {/* Add Room Drawer - FIXED */}
      <Drawer 
        isOpen={showAddDrawer} 
        onClose={() => setShowAddDrawer(false)}
        title="Add New Room"
        size="medium"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Room Number *</label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 101, 201, ICU-01"
              value={addForm.roomNumber}
              onChange={(e) => setAddForm({ ...addForm, roomNumber: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Room Type *</label>
            <select
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={addForm.type}
              onChange={(e) => setAddForm({ ...addForm, type: e.target.value })}
            >
              <option value="General Ward">General Ward</option>
              <option value="Private Room">Private Room</option>
              <option value="ICU">ICU</option>
              <option value="Deluxe Suite">Deluxe Suite</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Floor *</label>
            <input
              type="number"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={addForm.floor}
              onChange={(e) => setAddForm({ ...addForm, floor: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price Per Day (₹) *</label>
            <input
              type="number"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 1000"
              value={addForm.pricePerDay}
              onChange={(e) => setAddForm({ ...addForm, pricePerDay: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amenities</label>
            <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
              {amenitiesOptions[addForm.type]?.join(', ') || 'Standard amenities'}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddDrawer(false)}>Cancel</Button>
            <Button className="flex-1" onClick={handleAddRoom}>Add Room</Button>
          </div>
        </div>
      </Drawer>

      {/* Edit Room Drawer */}
      <Drawer 
        isOpen={showEditDrawer} 
        onClose={() => setShowEditDrawer(false)}
        title={`Edit Room ${selectedRoom?.roomNumber}`}
        size="medium"
      >
        {selectedRoom && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room Number</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg bg-gray-50"
                value={selectedRoom.roomNumber}
                disabled
              />
              <p className="text-xs text-gray-400 mt-1">Room number cannot be changed</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room Type *</label>
              <select
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={editForm.type}
                onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
              >
                <option value="General Ward">General Ward</option>
                <option value="Private Room">Private Room</option>
                <option value="ICU">ICU</option>
                <option value="Deluxe Suite">Deluxe Suite</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Floor *</label>
              <input
                type="number"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={editForm.floor}
                onChange={(e) => setEditForm({ ...editForm, floor: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price Per Day (₹) *</label>
              <input
                type="number"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={editForm.pricePerDay}
                onChange={(e) => setEditForm({ ...editForm, pricePerDay: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amenities</label>
              <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
                {amenitiesOptions[editForm.type]?.join(', ') || 'Standard amenities'}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setShowEditDrawer(false)}>Cancel</Button>
              <Button className="flex-1" onClick={handleUpdateRoom}>Update Room</Button>
            </div>
          </div>
        )}
      </Drawer>

      {/* Assign Patient Drawer */}
      <Drawer 
        isOpen={showAssignDrawer} 
        onClose={() => {
          setShowAssignDrawer(false);
          setPatientRoomInfo(null);
        }}
        title={`Assign Patient - Room ${selectedRoom?.roomNumber}`}
        size="medium"
      >
        {selectedRoom && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Room Details</p>
              <p className="font-semibold">{selectedRoom.type}</p>
              <p className="text-sm text-gray-500">Rate: ₹{selectedRoom.pricePerDay}/day</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Patient *</label>
              <select
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={assignForm.patientId}
                onChange={async (e) => {
                  const patientId = e.target.value;
                  setAssignForm({ ...assignForm, patientId });
                  if (patientId) {
                    await checkPatientAssignment(patientId);
                  } else {
                    setPatientRoomInfo(null);
                  }
                }}
                required
              >
                <option value="">Select Patient</option>
                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>
                    {patient.name} - {patient.phone}
                  </option>
                ))}
              </select>
              
              {/* Show warning if patient is already in another room */}
              {patientRoomInfo && (
                <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-700 flex items-center gap-1">
                    ⚠️ This patient is currently assigned to <strong>Room {patientRoomInfo.roomNumber}</strong>
                  </p>
                  <p className="text-xs text-yellow-600 mt-1">Please discharge them first before assigning to a new room.</p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Admission Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={assignForm.admissionDate}
                onChange={(e) => setAssignForm({ ...assignForm, admissionDate: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expected Discharge Date (Optional)</label>
              <input
                type="date"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={assignForm.expectedDischargeDate}
                onChange={(e) => setAssignForm({ ...assignForm, expectedDischargeDate: e.target.value })}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => {
                  setShowAssignDrawer(false);
                  setPatientRoomInfo(null);
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1" 
                onClick={handleAssignSubmit}
                disabled={!!patientRoomInfo}
              >
                Assign Patient
              </Button>
            </div>
            {patientRoomInfo && (
              <p className="text-xs text-red-500 text-center">Cannot assign - patient already in another room</p>
            )}
          </div>
        )}
      </Drawer>

      {/* View Room Details Modal */}
      {showViewModal && selectedRoom && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Room Details</h2>
              <button onClick={() => setShowViewModal(false)} className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Room Number</p>
                  <p className="font-semibold text-lg">{selectedRoom.roomNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Type</p>
                  <p className="font-semibold">{selectedRoom.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Floor</p>
                  <p className="font-semibold">{selectedRoom.floor}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Price Per Day</p>
                  <p className="font-semibold text-primary-600">₹{selectedRoom.pricePerDay}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    selectedRoom.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {selectedRoom.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Current Patient</p>
                  <p className="font-medium">{selectedRoom.currentPatientName || '—'}</p>
                </div>
              </div>

              {selectedRoom.amenities && selectedRoom.amenities.length > 0 && (
                <div>
                  <p className="text-sm text-gray-500 mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedRoom.amenities.map((amenity, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedRoom.admissionDate && (
                <>
                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-500">Admission Date</p>
                    <p className="font-medium">{new Date(selectedRoom.admissionDate).toLocaleDateString()}</p>
                  </div>
                  {selectedRoom.expectedDischargeDate && (
                    <div>
                      <p className="text-sm text-gray-500">Expected Discharge Date</p>
                      <p className="font-medium">{new Date(selectedRoom.expectedDischargeDate).toLocaleDateString()}</p>
                    </div>
                  )}
                </>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setShowViewModal(false)}>Close</Button>
                {selectedRoom.status !== 'occupied' && (
                  <Button onClick={() => {
                    setShowViewModal(false);
                    handleAssignPatient(selectedRoom);
                  }}>
                    Assign Patient
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Rooms;