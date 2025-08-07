import React, { useState, useEffect } from 'react';
import { FiSearch, FiEye, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';

const MyActionsPage = () => {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionData, setActionData] = useState({});
  const [loading, setLoading] = useState(false);

  // Mock data - replace with actual API call
  useEffect(() => {
    const mockRequests = [
      {
        id: 'REQ-001234',
        jobDescription: 'Steel beam installation',
        requesterName: 'Jane Smith',
        unit: 'Unit A',
        requestDate: '2024-01-15',
        status: 'Pending Action',
        priority: 'High',
        resources: {
          Manpower: [
            { skill: 'Welder', experience: 5, quantity: 2, duration: 3, shift: 'Day' }
          ],
          Crane: [
            { type: 'Mobile', capacity: 50, height: 30, duration: 8, operator: 'Yes' }
          ]
        }
      },
      {
        id: 'REQ-001235',
        jobDescription: 'Scaffolding setup for maintenance',
        requesterName: 'Mike Johnson',
        unit: 'Unit B',
        requestDate: '2024-01-14',
        status: 'Pending Action',
        priority: 'Medium',
        resources: {
          Scaffolding: [
            { type: 'Supported', area: 100, height: 15, duration: 7, safety: 'Required' }
          ],
          Rope: [
            { type: 'Steel Wire', length: 50, diameter: 12, quantity: 4, purpose: 'Safety' }
          ]
        }
      },
      {
        id: 'REQ-001236',
        jobDescription: 'Equipment lifting operation',
        requesterName: 'Sarah Davis',
        unit: 'Unit C',
        requestDate: '2024-01-13',
        status: 'Pending Action',
        priority: 'Low',
        resources: {
          Crane: [
            { type: 'Overhead', capacity: 25, height: 20, duration: 4, operator: 'Yes' }
          ],
          Manpower: [
            { skill: 'Helper', experience: 2, quantity: 4, duration: 1, shift: 'Day' }
          ]
        }
      }
    ];

    setRequests(mockRequests);
    setFilteredRequests(mockRequests);
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = requests.filter(request =>
        request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.jobDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.requesterName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredRequests(filtered);
    } else {
      setFilteredRequests(requests);
    }
  }, [searchTerm, requests]);

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
  };

  const handleActionChange = (requestId, resourceType, resourceIndex, field, value) => {
    setActionData(prev => ({
      ...prev,
      [`${requestId}-${resourceType}-${resourceIndex}-${field}`]: value
    }));
  };

  const handleSubmitAction = async (requestId) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update request status
      setRequests(prev => prev.map(req => 
        req.id === requestId ? { ...req, status: 'Action Submitted' } : req
      ));
      
      toast.success('Action submitted successfully!');
      setSelectedRequest(null);
      
    } catch (error) {
      toast.error('Failed to submit action. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-50 dark:bg-red-900/20';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20';
      case 'Low': return 'text-green-600 bg-green-50 dark:bg-green-900/20';
      default: return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const RequestDetailsModal = ({ request, onClose }) => {
    if (!request) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 dark:border-secondary-700 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Request Details - {request.id}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Request Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Job Description
                </label>
                <p className="text-gray-900 dark:text-white">{request.jobDescription}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Requester
                </label>
                <p className="text-gray-900 dark:text-white">{request.requesterName}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Unit
                </label>
                <p className="text-gray-900 dark:text-white">{request.unit}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Priority
                </label>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(request.priority)}`}>
                  {request.priority}
                </span>
              </div>
            </div>

            {/* Resources and Actions */}
            {Object.entries(request.resources).map(([resourceType, resourceList]) => (
              <div key={resourceType} className="border border-gray-200 dark:border-secondary-700 rounded-lg">
                <div className="bg-gray-50 dark:bg-secondary-700 px-4 py-3 border-b border-gray-200 dark:border-secondary-600">
                  <h3 className="font-medium text-gray-900 dark:text-white">{resourceType}</h3>
                </div>
                
                <div className="p-4 space-y-4">
                  {resourceList.map((resource, index) => (
                    <div key={index} className="border border-gray-100 dark:border-secondary-600 rounded-lg p-4">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                        {Object.entries(resource).map(([key, value]) => (
                          <div key={key}>
                            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </label>
                            <p className="text-sm text-gray-900 dark:text-white">{value}</p>
                          </div>
                        ))}
                      </div>
                      
                      {/* Action Inputs */}
                      <div className="border-t border-gray-100 dark:border-secondary-600 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Items I Can Provide *
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={actionData[`${request.id}-${resourceType}-${index}-quantity`] || ''}
                            onChange={(e) => handleActionChange(request.id, resourceType, index, 'quantity', e.target.value)}
                            className="w-full border border-gray-300 dark:border-secondary-600 rounded px-3 py-2 text-sm bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Enter quantity"
                            required
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Remarks
                          </label>
                          <textarea
                            value={actionData[`${request.id}-${resourceType}-${index}-remarks`] || ''}
                            onChange={(e) => handleActionChange(request.id, resourceType, index, 'remarks', e.target.value)}
                            className="w-full border border-gray-300 dark:border-secondary-600 rounded px-3 py-2 text-sm bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            placeholder="Add your remarks..."
                            rows="2"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Submit Button */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-secondary-700">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 dark:border-secondary-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-secondary-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSubmitAction(request.id)}
                disabled={loading}
                className="bg-primary-500 hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    <span>Submit Action</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          My Actions
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Review and respond to resource requests assigned to you
        </p>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by Request ID, Job Description, or Requester..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-secondary-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Request ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Job Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Requester
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-secondary-700">
              {filteredRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50 dark:hover:bg-secondary-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600 dark:text-primary-400">
                    {request.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {request.jobDescription}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div>
                      <div className="font-medium">{request.requesterName}</div>
                      <div className="text-gray-500 dark:text-gray-400">{request.unit}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {new Date(request.requestDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(request.priority)}`}>
                      {request.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      request.status === 'Pending Action' 
                        ? 'text-yellow-800 bg-yellow-100 dark:bg-yellow-900/20' 
                        : 'text-green-800 bg-green-100 dark:bg-green-900/20'
                    }`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm space-x-2">
                    <button
                      onClick={() => handleViewDetails(request)}
                      className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium flex items-center space-x-1"
                      title="View Details"
                    >
                      <FiEye className="w-4 h-4" />
                      <span>View Details</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredRequests.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">
                {searchTerm ? 'No requests found matching your search.' : 'No requests assigned to you yet.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Request Details Modal */}
      {selectedRequest && (
        <RequestDetailsModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </div>
  );
};

export default MyActionsPage;