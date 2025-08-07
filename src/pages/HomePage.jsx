import React, { useState } from 'react';

const HomePage = () => {
  const [selectedResource, setSelectedResource] = useState('Manpower');

  const resourceTypes = [
    {
      name: 'Rope',
      image: 'https://images.pexels.com/photos/220072/pexels-photo-220072.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Various types of ropes and cables for lifting and securing'
    },
    {
      name: 'Crane',
      image: 'https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Heavy lifting equipment and mobile cranes'
    },
    {
      name: 'Scaffolding',
      image: 'https://images.pexels.com/photos/834892/pexels-photo-834892.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Scaffolding systems and temporary structures'
    },
    {
      name: 'Manpower',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Skilled workers and technical personnel'
    }
  ];

  const dashboardData = {
    Rope: {
      totalRequests: 45,
      pendingApprovals: 8,
      activeJobs: 12,
      recentActivity: 'New rope request submitted for Block A construction'
    },
    Crane: {
      totalRequests: 23,
      pendingApprovals: 3,
      activeJobs: 7,
      recentActivity: 'Crane allocated for steel beam installation'
    },
    Scaffolding: {
      totalRequests: 67,
      pendingApprovals: 15,
      activeJobs: 22,
      recentActivity: 'Scaffolding setup completed at Zone C'
    },
    Manpower: {
      totalRequests: 89,
      pendingApprovals: 12,
      activeJobs: 31,
      recentActivity: 'Technical team assigned to welding project'
    }
  };

  const selectedData = dashboardData[selectedResource];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Resource Exchange Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Select a resource type to view its dashboard
        </p>
      </div>

      {/* Resource Type Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {resourceTypes.map((resource) => (
          <div
            key={resource.name}
            onClick={() => setSelectedResource(resource.name)}
            className={`
              cursor-pointer rounded-xl overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-lg
              ${selectedResource === resource.name
                ? 'ring-4 ring-primary-500 shadow-xl bg-primary-50 dark:bg-primary-900/20'
                : 'bg-white dark:bg-secondary-800 shadow-md hover:shadow-lg'
              }
            `}
          >
            <div className="aspect-w-16 aspect-h-12">
              <img
                src={resource.image}
                alt={resource.name}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className={`
                text-lg font-semibold mb-2 transition-colors
                ${selectedResource === resource.name
                  ? 'text-primary-700 dark:text-primary-300'
                  : 'text-gray-900 dark:text-white'
                }
              `}>
                {resource.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {resource.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Dashboard Content */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {selectedResource} Dashboard
          </h2>
          <div className="w-20 h-1 bg-primary-500 rounded"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {selectedData.totalRequests}
            </div>
            <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">
              Total Requests
            </div>
          </div>
          
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6">
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
              {selectedData.pendingApprovals}
            </div>
            <div className="text-sm text-yellow-600 dark:text-yellow-400 font-medium">
              Pending Approvals
            </div>
          </div>
          
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {selectedData.activeJobs}
            </div>
            <div className="text-sm text-green-600 dark:text-green-400 font-medium">
              Active Jobs
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="border-t border-gray-200 dark:border-secondary-700 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h3>
          <div className="bg-gray-50 dark:bg-secondary-700 rounded-lg p-4">
            <p className="text-gray-700 dark:text-gray-300">
              {selectedData.recentActivity}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              2 hours ago
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;