import React, { useState } from 'react';
import { FiPlus, FiTrash2, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';

const RequestPage = () => {
  const [formData, setFormData] = useState({
    jobDescription: '',
    jobType: '',
    requestDateTime: '',
    jobStartDate: '',
    jobEndDate: '',
    requesterUnit: '',
    requesterLocation: '',
    jobLocation: '',
    remarks: ''
  });

  const [resources, setResources] = useState({
    Rope: [],
    Crane: [],
    Scaffolding: [],
    Manpower: []
  });

  const [editingRow, setEditingRow] = useState({ type: null, index: null });
  const [loading, setLoading] = useState(false);

  // Dropdown options (these would come from APIs)
  const dropdownOptions = {
    requesterUnit: ['Unit A', 'Unit B', 'Unit C', 'Unit D'],
    requesterLocation: ['Location 1', 'Location 2', 'Location 3', 'Location 4']
  };

  // Resource table configurations
  const resourceConfigs = {
    Rope: {
      columns: [
        { key: 'type', label: 'Rope Type', type: 'select', options: ['Steel Wire', 'Synthetic', 'Natural Fiber'] },
        { key: 'length', label: 'Length (m)', type: 'number' },
        { key: 'diameter', label: 'Diameter (mm)', type: 'number' },
        { key: 'quantity', label: 'Quantity', type: 'number' },
        { key: 'purpose', label: 'Purpose', type: 'text' }
      ]
    },
    Crane: {
      columns: [
        { key: 'type', label: 'Crane Type', type: 'select', options: ['Mobile', 'Tower', 'Overhead'] },
        { key: 'capacity', label: 'Capacity (tons)', type: 'number' },
        { key: 'height', label: 'Height (m)', type: 'number' },
        { key: 'duration', label: 'Duration (hours)', type: 'number' },
        { key: 'operator', label: 'Operator Required', type: 'select', options: ['Yes', 'No'] }
      ]
    },
    Scaffolding: {
      columns: [
        { key: 'type', label: 'Scaffolding Type', type: 'select', options: ['Supported', 'Suspended', 'Rolling'] },
        { key: 'area', label: 'Area (sq m)', type: 'number' },
        { key: 'height', label: 'Height (m)', type: 'number' },
        { key: 'duration', label: 'Duration (days)', type: 'number' },
        { key: 'safety', label: 'Safety Rails', type: 'select', options: ['Required', 'Not Required'] }
      ]
    },
    Manpower: {
      columns: [
        { key: 'skill', label: 'Skill Type', type: 'select', options: ['Welder', 'Electrician', 'Mechanic', 'Helper'] },
        { key: 'experience', label: 'Experience (years)', type: 'number' },
        { key: 'quantity', label: 'No. of People', type: 'number' },
        { key: 'duration', label: 'Duration (days)', type: 'number' },
        { key: 'shift', label: 'Shift', type: 'select', options: ['Day', 'Night', 'Both'] }
      ]
    }
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addResourceRow = (resourceType) => {
    const newRow = {};
    resourceConfigs[resourceType].columns.forEach(col => {
      newRow[col.key] = col.type === 'select' ? '' : '';
    });
    
    setResources(prev => ({
      ...prev,
      [resourceType]: [...prev[resourceType], newRow]
    }));
    
    // Don't automatically set to editing mode
    // setEditingRow({ type: resourceType, index: prev[resourceType].length });
  };

  const removeResourceRow = (resourceType, index) => {
    setResources(prev => ({
      ...prev,
      [resourceType]: prev[resourceType].filter((_, i) => i !== index)
    }));
  };

  const editResourceRow = (resourceType, index) => {
    setEditingRow({ type: resourceType, index });
  };

  const saveResourceRow = (resourceType, index, data) => {
    setResources(prev => ({
      ...prev,
      [resourceType]: prev[resourceType].map((row, i) => i === index ? data : row)
    }));
    setEditingRow({ type: null, index: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const submissionId = 'REQ-' + Date.now().toString().slice(-6);
      
      // Here you would make the actual API call
      console.log('Submitting request:', { formData, resources });
      
      toast.success(`Request submitted successfully! ID: ${submissionId}`);
      
      // Reset form
      setFormData({
        jobDescription: '',
        jobType: '',
        requestDateTime: '',
        jobStartDate: '',
        jobEndDate: '',
        requesterUnit: '',
        requesterLocation: '',
        jobLocation: '',
        remarks: ''
      });
      setResources({ Rope: [], Crane: [], Scaffolding: [], Manpower: [] });
      
    } catch (error) {
      toast.error('Failed to submit request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const ResourceTable = ({ resourceType }) => {
    const config = resourceConfigs[resourceType];
    const rows = resources[resourceType];

    return (
      <div className="bg-white dark:bg-secondary-800 rounded-lg border border-gray-200 dark:border-secondary-700">
        <div className="p-4 border-b border-gray-200 dark:border-secondary-700 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            {resourceType}
          </h3>
          <button
            type="button"
            onClick={() => addResourceRow(resourceType)}
            className="bg-primary-500 hover:bg-primary-600 text-white px-3 py-1 rounded-md text-sm flex items-center space-x-1 transition-colors"
          >
            <FiPlus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-secondary-700">
              <tr>
                {config.columns.map((col) => (
                  <th key={col.key} className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-secondary-700">
              {rows.map((row, index) => (
                <ResourceRow
                  key={index}
                  row={row}
                  index={index}
                  resourceType={resourceType}
                  config={config}
                  isEditing={editingRow.type === resourceType && editingRow.index === index}
                  onEdit={() => editResourceRow(resourceType, index)}
                  onSave={(data) => saveResourceRow(resourceType, index, data)}
                  onCancel={() => setEditingRow({ type: null, index: null })}
                  onRemove={() => removeResourceRow(resourceType, index)}
                />
              ))}
            </tbody>
          </table>
          
          {rows.length === 0 && (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No {resourceType.toLowerCase()} requests added yet
            </div>
          )}
        </div>
      </div>
    );
  };

  const ResourceRow = ({ row, index, resourceType, config, isEditing, onEdit, onSave, onCancel, onRemove }) => {
    const [editData, setEditData] = useState(row);

    const handleSave = () => {
      onSave(editData);
    };

    if (isEditing) {
      return (
        <tr className="bg-blue-50 dark:bg-blue-900/20">
          {config.columns.map((col) => (
            <td key={col.key} className="px-4 py-3">
              {col.type === 'select' ? (
                <select
                  value={editData[col.key]}
                  onChange={(e) => setEditData(prev => ({ ...prev, [col.key]: e.target.value }))}
                  className="w-full border border-gray-300 dark:border-secondary-600 rounded px-2 py-1 text-sm bg-white dark:bg-secondary-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select...</option>
                  {col.options.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={col.type}
                  value={editData[col.key]}
                  onChange={(e) => setEditData(prev => ({ ...prev, [col.key]: e.target.value }))}
                  className="w-full border border-gray-300 dark:border-secondary-600 rounded px-2 py-1 text-sm bg-white dark:bg-secondary-700 text-gray-900 dark:text-white"
                />
              )}
            </td>
          ))}
          <td className="px-4 py-3 text-right space-x-2">
            <button
              onClick={handleSave}
              className="text-green-600 hover:text-green-700 p-1"
              title="Save"
            >
              <FiSave className="w-4 h-4" />
            </button>
            <button
              onClick={onCancel}
              className="text-red-600 hover:text-red-700 p-1"
              title="Cancel"
            >
              <FiX className="w-4 h-4" />
            </button>
          </td>
        </tr>
      );
    }

    return (
      <tr className="hover:bg-gray-50 dark:hover:bg-secondary-700">
        {config.columns.map((col) => (
          <td key={col.key} className="px-4 py-3 text-sm text-gray-900 dark:text-gray-300">
            {row[col.key] || '-'}
          </td>
        ))}
        <td className="px-4 py-3 text-right space-x-2">
          <button
            onClick={onEdit}
            className="text-blue-600 hover:text-blue-700 p-1"
            title="Edit"
          >
            <FiEdit2 className="w-4 h-4" />
          </button>
          <button
            onClick={onRemove}
            className="text-red-600 hover:text-red-700 p-1"
            title="Remove"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </td>
      </tr>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Resource Request
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Submit your resource requirements for approval
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Job Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Job Description *
              </label>
              <input
                type="text"
                value={formData.jobDescription}
                onChange={(e) => handleFormChange('jobDescription', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Job Type *
              </label>
              <input
                type="text"
                value={formData.jobType}
                onChange={(e) => handleFormChange('jobType', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Request Date & Time *
              </label>
              <input
                type="datetime-local"
                value={formData.requestDateTime}
                onChange={(e) => handleFormChange('requestDateTime', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Job Start Date *
              </label>
              <input
                type="date"
                value={formData.jobStartDate}
                onChange={(e) => handleFormChange('jobStartDate', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Job End Date *
              </label>
              <input
                type="date"
                value={formData.jobEndDate}
                onChange={(e) => handleFormChange('jobEndDate', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Requester Unit *
              </label>
              <select
                value={formData.requesterUnit}
                onChange={(e) => handleFormChange('requesterUnit', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              >
                <option value="">Select Unit</option>
                {dropdownOptions.requesterUnit.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Requester Location *
              </label>
              <select
                value={formData.requesterLocation}
                onChange={(e) => handleFormChange('requesterLocation', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              >
                <option value="">Select Location</option>
                {dropdownOptions.requesterLocation.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Job Location *
              </label>
              <input
                type="text"
                value={formData.jobLocation}
                onChange={(e) => handleFormChange('jobLocation', e.target.value)}
                className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Remarks
            </label>
            <textarea
              value={formData.remarks}
              onChange={(e) => handleFormChange('remarks', e.target.value)}
              rows={3}
              className="w-full border border-gray-300 dark:border-secondary-600 rounded-lg px-3 py-2 bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>

        {/* Resource Tables */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Resource Requirements
          </h2>
          
          {Object.keys(resourceConfigs).map(resourceType => (
            <ResourceTable key={resourceType} resourceType={resourceType} />
          ))}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-500 hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium px-8 py-3 rounded-lg transition-colors flex items-center space-x-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <span>Submit Request</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RequestPage;