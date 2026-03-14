import React, { useState } from 'react';
import { Users, UserPlus, TrendingUp, Calendar } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import PieChart from '../components/charts/PieChart';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';
import ProgressBar from '../components/common/ProgressBar';
import AdminTable from '../components/common/AdminTable';

const Dashboard = () => {
  const [dateRange, setDateRange] = useState('30days');

  const statsData = [
    {
      title: 'Total Users',
      value: '12,345',
      change: '+12.5%',
      changeType: 'increase',
      icon: <Users className="h-6 w-6" />,
      color: 'blue'
    },
    {
      title: 'Total Admins',
      value: '89',
      change: '+5.2%',
      changeType: 'increase',
      icon: <UserPlus className="h-6 w-6" />,
      color: 'green'
    },
    {
      title: 'New Users',
      value: '1,234',
      change: '-2.1%',
      changeType: 'decrease',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'purple'
    }
  ];

  const pieChartData = {
    labels: ['Active Users', 'Admins', 'Inactive Users'],
    datasets: [
      {
        data: [65, 15, 12],
        backgroundColor: [
          'rgba(59, 130, 246, 0.9)',
          'rgba(34, 197, 94, 0.9)',
          'rgba(156, 163, 175, 0.9)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(156, 163, 175, 1)'
        ],
        borderWidth: 2,
        hoverOffset: 4
      },
    ],
  };

  const progressData = [
    { label: 'Daily Active Users', value: 78, color: 'blue' },
    { label: 'Weekly Engagement', value: 62, color: 'green' },
    { label: 'Monthly Retention', value: 45, color: 'purple' },
    { label: 'Task Completion', value: 89, color: 'orange' }
  ];

  const getLineChartData = () => {
    const labels = dateRange === '7days' 
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : dateRange === '30days'
      ? Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`)
      : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return {
      labels,
      datasets: [
        {
          label: 'Users',
          data: labels.map(() => Math.floor(Math.random() * 1000) + 500),
          borderColor: 'rgba(59, 130, 246, 1)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
        },
      ],
    };
  };

  const barChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Activity Level',
        data: [78, 82, 65, 89, 92, 45, 38],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(156, 163, 175, 0.8)',
          'rgba(107, 114, 128, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(251, 146, 60, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(156, 163, 175, 1)',
          'rgba(107, 114, 128, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8,
        barThickness: 40
      },
    ],
  };


  const admins = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Super Admin', addDate: '2024-01-15', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Admin', addDate: '2024-01-20', status: 'active' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Admin', addDate: '2024-02-10', status: 'active' },
    { id: 6, name: 'Diana Miller', email: 'diana@example.com', role: 'Admin', addDate: '2024-02-20', status: 'active' },
    { id: 7, name: 'Edward Davis', email: 'edward@example.com', role: 'Super Admin', addDate: '2024-03-01', status: 'active' },
    { id: 9, name: 'George Martinez', email: 'george@example.com', role: 'Admin', addDate: '2024-03-10', status: 'active' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening with your system today.</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Analytics Section */}
      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        {/* Pie Chart */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">User Distribution</h3>
          <PieChart data={pieChartData} />
        </div>

        {/* Progress Analytics */}
        <div className="card p-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Activity Analytics</h3>
          <div className="space-y-2">
            {progressData.map((item, index) => (
              <ProgressBar key={index} {...item} />
            ))}
          </div>
          <div className="mt-4">
            <BarChart data={barChartData} />
          </div>
        </div>
      </div>

      {/* User Growth Chart */}
      <div className="card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">User Growth</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setDateRange('7days')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                dateRange === '7days' 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setDateRange('30days')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                dateRange === '30days' 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              30 Days
            </button>
            <button
              onClick={() => setDateRange('year')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                dateRange === 'year' 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              Year
            </button>
          </div>
        </div>
        <LineChart data={getLineChartData()} />
      </div>

      {/* Recent Admins Table */}
      <div>
        <AdminTable admins={admins} />
      </div>
    </div>
  );
};

export default Dashboard;
