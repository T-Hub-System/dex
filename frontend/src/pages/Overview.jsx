import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Code, Shield, Activity, Users } from 'lucide-react';
import { mockStats } from '../mock-data';

const Overview = () => {
  const stats = [
    {
      icon: Code,
      label: 'Total Scripts',
      value: mockStats.totalScripts,
      color: 'text-red-400',
      bg: 'bg-red-600/10'
    },
    {
      icon: Users,
      label: 'Active HWIDs',
      value: mockStats.activeHWIDs,
      color: 'text-blue-400',
      bg: 'bg-blue-600/10'
    },
    {
      icon: Activity,
      label: 'API Calls',
      value: mockStats.apiCalls.toLocaleString(),
      color: 'text-green-400',
      bg: 'bg-green-600/10'
    },
    {
      icon: Shield,
      label: 'Active Services',
      value: mockStats.activeServices,
      color: 'text-purple-400',
      bg: 'bg-purple-600/10'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Overview</h1>
        <p className="text-gray-400">Dashboard statistics and system overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className="bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:border-red-600/30 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Info */}
      <Card className="bg-gray-900/50 border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">System Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <p className="text-gray-400 text-sm mb-1">API Status</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <p className="text-white font-medium">Online</p>
              </div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <p className="text-gray-400 text-sm mb-1">Last Updated</p>
              <p className="text-white font-medium">{new Date().toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Overview;