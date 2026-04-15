import { useState, useMemo } from 'react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import Drawer from '../components/common/Drawer';
import { Bed, Plus, Search, User, Filter, X, Calendar, DollarSign, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const Rooms = ({ userRole = 'admin' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);
  const [showAssignDrawer, setShowAssignDrawer] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [rooms, setRooms] = useState([
    // General Ward (1-10)
    { id: 101, type: 'General Ward', status: 'occupied', patient: 'John Doe', patientId: 'P001', price: 1000, floor: 1, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 102, type: 'General Ward', status: 'available', patient: null, patientId: null, price: 1000, floor: 1, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 103, type: 'General Ward', status: 'available', patient: null, patientId: null, price: 1000, floor: 1, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 104, type: 'General Ward', status: 'occupied', patient: 'Sarah Smith', patientId: 'P002', price: 1000, floor: 1, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 105, type: 'General Ward', status: 'available', patient: null, patientId: null, price: 1000, floor: 1, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 106, type: 'General Ward', status: 'occupied', patient: 'Mike Johnson', patientId: 'P003', price: 1000, floor: 2, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 107, type: 'General Ward', status: 'available', patient: null, patientId: null, price: 1000, floor: 2, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 108, type: 'General Ward', status: 'occupied', patient: 'Lisa Anderson', patientId: 'P004', price: 1000, floor: 2, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 109, type: 'General Ward', status: 'available', patient: null, patientId: null, price: 1000, floor: 2, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    { id: 110, type: 'General Ward', status: 'available', patient: null, patientId: null, price: 1000, floor: 2, amenities: ['Attached Bathroom', 'Nurse Call Button'] },
    
    // Private Rooms (201-210)
    { id: 201, type: 'Private Room', status: 'occupied', patient: 'Emma Wilson', patientId: 'P005', price: 2500, floor: 2, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 202, type: 'Private Room', status: 'available', patient: null, patientId: null, price: 2500, floor: 2, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 203, type: 'Private Room', status: 'occupied', patient: 'David Lee', patientId: 'P006', price: 2500, floor: 2, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 204, type: 'Private Room', status: 'available', patient: null, patientId: null, price: 2500, floor: 2, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 205, type: 'Private Room', status: 'occupied', patient: 'Maria Garcia', patientId: 'P007', price: 2500, floor: 2, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 206, type: 'Private Room', status: 'available', patient: null, patientId: null, price: 2500, floor: 3, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 207, type: 'Private Room', status: 'occupied', patient: 'James Wilson', patientId: 'P008', price: 2500, floor: 3, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 208, type: 'Private Room', status: 'available', patient: null, patientId: null, price: 2500, floor: 3, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 209, type: 'Private Room', status: 'available', patient: null, patientId: null, price: 2500, floor: 3, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    { id: 210, type: 'Private Room', status: 'occupied', patient: 'Patricia Brown', patientId: 'P009', price: 2500, floor: 3, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge'] },
    
    // ICU (301-308)
    { id: 301, type: 'ICU', status: 'occupied', patient: 'Robert Brown', patientId: 'P010', price: 5000, floor: 3, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    { id: 302, type: 'ICU', status: 'available', patient: null, patientId: null, price: 5000, floor: 3, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    { id: 303, type: 'ICU', status: 'occupied', patient: 'Michael Chen', patientId: 'P011', price: 5000, floor: 3, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    { id: 304, type: 'ICU', status: 'available', patient: null, patientId: null, price: 5000, floor: 3, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    { id: 305, type: 'ICU', status: 'occupied', patient: 'Jennifer Taylor', patientId: 'P012', price: 5000, floor: 3, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    { id: 306, type: 'ICU', status: 'available', patient: null, patientId: null, price: 5000, floor: 4, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    { id: 307, type: 'ICU', status: 'occupied', patient: 'William Davis', patientId: 'P013', price: 5000, floor: 4, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    { id: 308, type: 'ICU', status: 'available', patient: null, patientId: null, price: 5000, floor: 4, amenities: ['Ventilator', 'Monitor', 'Attached Bathroom', '24x7 Nursing'] },
    
    // Deluxe Suite (401-405)
    { id: 401, type: 'Deluxe Suite', status: 'occupied', patient: 'Richard Anderson', patientId: 'P014', price: 8000, floor: 4, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge', 'Sofa', 'Dining Area', 'Private Balcony'] },
    { id: 402, type: 'Deluxe Suite', status: 'available', patient: null, patientId: null, price: 8000, floor: 4, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge', 'Sofa', 'Dining Area', 'Private Balcony'] },
    { id: 403, type: 'Deluxe Suite', status: 'occupied', patient: 'Susan Miller', patientId: 'P015', price: 8000, floor: 4, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge', 'Sofa', 'Dining Area', 'Private Balcony'] },
    { id: 404, type: 'Deluxe Suite', status: 'available', patient: null, patientId: null, price: 8000, floor: 4, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge', 'Sofa', 'Dining Area', 'Private Balcony'] },
    { id: 405, type: 'Deluxe Suite', status: 'occupied', patient: 'Thomas Wilson', patientId: 'P016', price: 8000, floor: 4, amenities: ['AC', 'TV', 'Attached Bathroom', 'WiFi', 'Mini Fridge', 'Sofa', 'Dining Area', 'Private Balcony'] },
  ]);

  // Stats
  const stats = {
    total: rooms.length,
    available: rooms.filter(r => r.status === 'available').length,
    occupied: rooms.filter(r => r.status === 'occupied').length,
    totalRevenue: rooms.filter(r => r.status === 'occupied').reduce((sum, r) => sum + r.price, 0),
  };

  // Filter rooms
  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      const matchesSearch = room.id.toString().includes(searchTerm) ||
        (room.patient && room.patient.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesType = filterType === 'all' || room.type === filterType;
      const matchesStatus = filterStatus === 'all' || room.status === filterStatus;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [rooms, searchTerm, filterType, filterStatus]);

  // Pagination
  const totalItems = filteredRooms.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedRooms = filteredRooms.slice(startIndex, startIndex + pageSize);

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

  const handleAssignPatient = (room) => {
    setSelectedRoom(room);
    setShowAssignDrawer(true);
  };

  const handleDischarge = (roomId) => {
    if (window.confirm('Discharge patient from this room?')) {
      setRooms(rooms.map(room => 
        room.id === roomId 
          ? { ...room, status: 'available', patient: null, patientId: null }
          : room
      ));
      toast.success('Patient discharged successfully');
    }
  };

  const handleAssignSubmit = () => {
    setShowAssignDrawer(false);
    setSelectedRoom(null);
    toast.success('Patient assigned successfully');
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
          <Button icon={<Plus className="w-4 h-4" />}>Add Room</Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card text-center">
            <Bed className="w-6 h-6 text-primary-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{stats.total}</p>
            <p className="text-xs text-gray-500">Total Rooms</p>
          </div>
          <div className="card text-center">
            <Activity className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{stats.available}</p>
            <p className="text-xs text-gray-500">Available</p>
          </div>
          <div className="card text-center">
            <User className="w-6 h-6 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">{stats.occupied}</p>
            <p className="text-xs text-gray-500">Occupied</p>
          </div>
          <div className="card text-center">
            <DollarSign className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Daily Revenue</p>
          </div>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by room number or patient name..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="input pl-10"
                />
              </div>
            </div>
            <select
              value={filterType}
              onChange={handleTypeChange}
              className="input w-auto"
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
              className="input w-auto"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
            </select>
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedRooms.map((room) => (
            <div key={room.id} className="card hover:shadow-md transition-shadow">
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
                    <h3 className="font-semibold text-lg">Room {room.id}</h3>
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
                {room.patient ? (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{room.patient}</span>
                      <span className="text-xs text-gray-400">ID: {room.patientId}</span>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleDischarge(room.id)}
                      >
                        Discharge
                      </Button>
                      <Button size="sm" className="flex-1">View Details</Button>
                    </div>
                  </>
                ) : (
                  <Button 
                    size="sm" 
                    className="w-full" 
                    onClick={() => handleAssignPatient(room)}
                  >
                    Assign Patient
                  </Button>
                )}
                <div className="mt-2 text-sm text-gray-500 flex justify-between">
                  <span>Rate: ₹{room.price}/day</span>
                  <span className="text-xs">Floor {room.floor}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalItems > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            onPageSizeChange={(newSize) => {
              setPageSize(newSize);
              setCurrentPage(1);
            }}
            totalItems={totalItems}
            showPageSize={true}
            pageSizeOptions={[9, 18, 27, 36]}
            showFirstLast={true}
            showTotal={true}
          />
        )}

        {/* No results */}
        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <Bed className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600">No rooms found</h3>
            <p className="text-gray-400 mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Assign Patient Drawer */}
      <Drawer 
        isOpen={showAssignDrawer} 
        onClose={() => setShowAssignDrawer(false)}
        title={`Assign Patient - Room ${selectedRoom?.id}`}
      >
        {selectedRoom && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Room Details</p>
              <p className="font-semibold">{selectedRoom.type}</p>
              <p className="text-sm text-gray-500">Rate: ₹{selectedRoom.price}/day</p>
            </div>

            <div>
              <label className="label">Search Patient</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or ID..."
                  className="input pl-10"
                />
              </div>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {['John Doe', 'Sarah Smith', 'Mike Johnson', 'Emma Wilson', 'David Lee'].map((patient) => (
                <label key={patient} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="patient" className="w-4 h-4" />
                  <div>
                    <p className="font-medium">{patient}</p>
                    <p className="text-xs text-gray-500">ID: P00{Math.floor(Math.random() * 100)}</p>
                  </div>
                </label>
              ))}
            </div>

            <div>
              <label className="label">Admission Date</label>
              <input type="date" className="input" defaultValue={new Date().toISOString().split('T')[0]} />
            </div>

            <div>
              <label className="label">Expected Discharge Date</label>
              <input type="date" className="input" />
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setShowAssignDrawer(false)}>Cancel</Button>
              <Button className="flex-1" onClick={handleAssignSubmit}>Assign Patient</Button>
            </div>
          </div>
        )}
      </Drawer>
    </Layout>
  );
};

export default Rooms;