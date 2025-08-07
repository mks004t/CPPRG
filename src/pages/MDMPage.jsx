import React from 'react';
import { FiDatabase, FiSettings, FiUsers, FiTool } from 'react-icons/fi';

const MDMPage = () => {
  const mdmModules = [
    {
      title: 'Resource Master',
      description: 'Manage resource types, categories, and specifications',
      icon: FiTool,
      color: 'blue',
      items: ['Rope Types', 'Crane Specifications', 'Scaffolding Categories', 'Manpower Skills']
    },
    {
      title: 'User Management',
      description: 'Manage users, roles, and permissions',
      icon: FiUsers,
      color: 'green',
      items: ['User Profiles', 'Role Assignments', 'Department Mapping', 'Access Control']
    },
    {
      title: 'System Configuration',
      description: 'Configure system settings and parameters',
      icon: FiSettings,
      color: 'purple',
      items: ['Approval Workflows', 'Notification Settings', 'Business Rules', 'Integration Settings']
    },
    {
      title: 'Data Maintenance',
      description: 'Maintain reference data and lookup values',
      icon: FiDatabase,
      color: 'orange',
      items: ['Units & Locations', 'Job Types', 'Priority Levels', 'Status Codes']
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Master Data Management (MDM)
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage system configuration, users, and reference data
        </p>
      </div>

      {/* MDM Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mdmModules.map((module, index) => {
          const Icon = module.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${getColorClasses(module.color)} p-6 text-white`}>
                <div className="flex items-center space-x-3">
                  <Icon className="w-8 h-8" />
                  <div>
                    <h2 className="text-xl font-semibold">{module.title}</h2>
                    <p className="text-white/90 text-sm mt-1">{module.description}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="space-y-3">
                  {module.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-700 rounded-lg hover:bg-gray-100 dark:hover:bg-secondary-600 transition-colors cursor-pointer"
                    >
                      <span className="text-gray-900 dark:text-white font-medium">
                        {item}
                      </span>
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-secondary-600">
                  <button className={`w-full bg-gradient-to-r ${getColorClasses(module.color)} text-white py-2 px-4 rounded-lg transition-all duration-300 hover:shadow-lg`}>
                    Manage {module.title}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          System Statistics
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              1,245
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Total Resources
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              89
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Active Users
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              15
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Departments
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
              7
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Locations
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white dark:bg-secondary-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Recent MDM Activities
        </h2>
        
        <div className="space-y-4">
          {[
            { action: 'Added new rope specification', user: 'Admin User', time: '2 hours ago', type: 'create' },
            { action: 'Updated crane capacity limits', user: 'System Admin', time: '5 hours ago', type: 'update' },
            { action: 'Created new user role', user: 'Super Admin', time: '1 day ago', type: 'create' },
            { action: 'Modified approval workflow', user: 'Admin User', time: '2 days ago', type: 'update' }
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-secondary-700 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  activity.type === 'create' ? 'bg-green-500' : 'bg-blue-500'
                }`}></div>
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {activity.action}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    by {activity.user}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {activity.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MDMPage;