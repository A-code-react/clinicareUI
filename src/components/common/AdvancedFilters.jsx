import { useState, useEffect } from 'react';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import Button from './Button';

const getEmptyFilters = (filters) => {
  return Object.fromEntries(Object.entries(filters || {}).map(([key, value]) => {
    if (value && typeof value === 'object') {
      if ('min' in value || 'max' in value) {
        return [key, { min: '', max: '' }];
      }
      if ('from' in value || 'to' in value) {
        return [key, { from: '', to: '' }];
      }
    }
    return [key, ''];
  }));
};

const AdvancedFilters = ({ 
  isOpen, 
  onClose, 
  onApply, 
  onReset,
  filtersConfig,
  currentFilters,
  title = "Advanced Filters"
}) => {
  const [localFilters, setLocalFilters] = useState(getEmptyFilters(currentFilters));
  const [expandedSections, setExpandedSections] = useState({});

  useEffect(() => {
    setLocalFilters(currentFilters ? { ...currentFilters } : getEmptyFilters(currentFilters));
  }, [currentFilters]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters = getEmptyFilters(localFilters);
    setLocalFilters(resetFilters);
    onReset();
  };

  const renderFilterInput = (filter) => {
    const value = localFilters[filter.key] || '';

    switch (filter.type) {
      case 'text':
        return (
          <input
            type="text"
            className="input"
            placeholder={filter.placeholder || `Enter ${filter.label}`}
            value={value}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
          />
        );

      case 'number':
        return (
          <input
            type="number"
            className="input"
            placeholder={filter.placeholder || `Enter ${filter.label}`}
            value={value}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
          />
        );

      case 'range':
        return (
          <div className="flex gap-2">
            <input
              type="number"
              className="input"
              placeholder="Min"
              value={value.min || ''}
              onChange={(e) => handleFilterChange(filter.key, { ...value, min: e.target.value })}
            />
            <span className="self-center">-</span>
            <input
              type="number"
              className="input"
              placeholder="Max"
              value={value.max || ''}
              onChange={(e) => handleFilterChange(filter.key, { ...value, max: e.target.value })}
            />
          </div>
        );

      case 'select':
        return (
          <select
            className="input"
            value={value}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
          >
            <option value="">All {filter.label}</option>
            {filter.options.map(opt => (
              <option key={opt.value || opt} value={opt.value || opt}>
                {opt.label || opt}
              </option>
            ))}
          </select>
        );

      case 'multiselect':
        const selectedValues = Array.isArray(value) ? value : [];
        return (
          <div className="space-y-2">
            {filter.options.map(opt => (
              <label key={opt.value || opt} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedValues.includes(opt.value || opt)}
                  onChange={(e) => {
                    let newValue;
                    if (e.target.checked) {
                      newValue = [...selectedValues, opt.value || opt];
                    } else {
                      newValue = selectedValues.filter(v => v !== (opt.value || opt));
                    }
                    handleFilterChange(filter.key, newValue);
                  }}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm">{opt.label || opt}</span>
              </label>
            ))}
          </div>
        );

      case 'date':
        return (
          <input
            type="date"
            className="input"
            value={value}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
          />
        );

      case 'daterange':
        return (
          <div className="flex gap-2">
            <input
              type="date"
              className="input"
              placeholder="From"
              value={value.from || ''}
              onChange={(e) => handleFilterChange(filter.key, { ...value, from: e.target.value })}
            />
            <input
              type="date"
              className="input"
              placeholder="To"
              value={value.to || ''}
              onChange={(e) => handleFilterChange(filter.key, { ...value, to: e.target.value })}
            />
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary-600" />
            <h2 className="text-xl font-semibold">{title}</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Sections */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {filtersConfig.map((section, idx) => (
            <div key={idx} className="mb-6 border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleSection(section.title)}
                className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold">{section.title}</span>
                {expandedSections[section.title] ? 
                  <ChevronUp className="w-4 h-4" /> : 
                  <ChevronDown className="w-4 h-4" />
                }
              </button>
              
              {expandedSections[section.title] !== false && (
                <div className="p-4 space-y-4">
                  {section.filters.map((filter) => (
                    <div key={filter.key}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {filter.label}
                      </label>
                      {renderFilterInput(filter)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t bg-gray-50">
          <Button variant="outline" onClick={handleReset}>
            Reset All
          </Button>
          <Button onClick={handleApply}>
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFilters;