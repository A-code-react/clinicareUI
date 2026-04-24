import { useState, useEffect, useRef } from 'react';
import { Search, User, Stethoscope, Calendar, FileText, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const GlobalSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchItems = async () => {
      if (searchTerm.length < 2) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        // Search patients
        const patientsRes = await api.get(`/patients?search=${searchTerm}&limit=5`);
        // Search doctors
        const doctorsRes = await api.get(`/doctors?search=${searchTerm}&limit=5`);
        
        const combined = [
          ...patientsRes.data.data.map(p => ({ ...p, type: 'patient', icon: User, path: `/patients/${p._id}` })),
          ...doctorsRes.data.data.map(d => ({ ...d, type: 'doctor', icon: Stethoscope, path: `/doctors/${d._id}` }))
        ];
        
        setResults(combined.slice(0, 10));
        setShowDropdown(true);
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(searchItems, 300);
    return () => clearTimeout(debounce);
  }, [searchTerm]);

  const handleSelect = (result) => {
    setSearchTerm('');
    setShowDropdown(false);
    navigate(result.path);
  };

  return (
    <div ref={searchRef} className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search patients, doctors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => searchTerm.length >= 2 && setShowDropdown(true)}
          className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
          >
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Search Dropdown */}
      {showDropdown && (searchTerm.length >= 2 || loading) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border max-h-96 overflow-y-auto z-50">
          {loading ? (
            <div className="p-4 text-center text-gray-500">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600 mx-auto"></div>
              <p className="text-xs mt-2">Searching...</p>
            </div>
          ) : results.length > 0 ? (
            <>
              <div className="p-2 border-b bg-gray-50">
                <p className="text-xs text-gray-500">Results</p>
              </div>
              {results.map((result) => (
                <button
                  key={result._id}
                  onClick={() => handleSelect(result)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <result.icon className="w-4 h-4 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{result.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{result.type}</p>
                  </div>
                  {result.type === 'patient' && result.phone && (
                    <p className="text-xs text-gray-400">{result.phone}</p>
                  )}
                </button>
              ))}
            </>
          ) : (
            <div className="p-4 text-center text-gray-500">
              <p className="text-sm">No results found for "{searchTerm}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;