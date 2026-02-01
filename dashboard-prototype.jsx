import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Users, FileText, Clock, XCircle, CheckCircle, DollarSign, Calendar, Bell, TrendingUp } from 'lucide-react';

const DashboardPrototype = () => {
  const [activeTab, setActiveTab] = useState('eboss');
  const [showNotifications, setShowNotifications] = useState(false);

  // eBOSS Data
  const ebossStats = {
    totalApplications: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
    paymentsCollected: 0
  };

  // LGU Valencia Data
  const lguStats = {
    totalEmployees: 156,
    presentToday: 142,
    pendingDocs: 23,
    departments: 12,
    attendance: {
      present: 142,
      late: 8,
      absent: 6
    }
  };

  // Admin Dashboard Data
  const adminStats = {
    totalUsers: 1,
    totalBusinesses: 0,
    totalPermits: 0,
    monthlyRevenue: 0
  };

  const monthlyRevenueData = [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 61000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 67000 }
  ];

  const businessTypesData = [
    { name: 'Sole Proprietors', value: 45, color: '#3B82F6' },
    { name: 'Partnerships', value: 30, color: '#10B981' },
    { name: 'Corporations', value: 25, color: '#F59E0B' }
  ];

  const notifications = [
    { id: 1, text: "New memo from Mayor's Office", time: "1 hour ago" },
    { id: 2, text: "PR-2024-02 approved", time: "4 hours ago" },
    { id: 3, text: "Attendance report ready", time: "Yesterday" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('eboss')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'eboss'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              eBOSS System
            </button>
            <button
              onClick={() => setActiveTab('lgu')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'lgu'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              LGU Valencia
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'admin'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Admin Dashboard
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* eBOSS Dashboard */}
        {activeTab === 'eboss' && (
          <div>
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-8 h-8 text-blue-600" />
                eBOSS - Electronic Business One-Stop Shop
              </h1>
              <p className="text-gray-600 mt-1">Dashboard Overview</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Applications</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{ebossStats.totalApplications}</p>
                    <p className="text-xs text-gray-400 mt-1">Billing no. (what my submitted applications)</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <FileText className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Approved / Completed</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{ebossStats.approved}</p>
                    <p className="text-xs text-gray-400 mt-1">Mga na-approve at na-release na documents</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Payments Collected</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">₱{ebossStats.paymentsCollected.toFixed(2)}</p>
                    <p className="text-xs text-gray-400 mt-1">Balang mga mga applications</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <DollarSign className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Pending / For Review</p>
                    <p className="text-3xl font-bold text-yellow-600 mt-2">{ebossStats.pending}</p>
                    <p className="text-xs text-gray-400 mt-1">Mga karaniwang pang i-check</p>
                  </div>
                  <div className="bg-yellow-100 p-3 rounded-lg">
                    <Clock className="w-8 h-8 text-yellow-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Rejected / Incomplete</p>
                    <p className="text-3xl font-bold text-red-600 mt-2">{ebossStats.rejected}</p>
                    <p className="text-xs text-gray-400 mt-1">Mga kulang ang requirements</p>
                  </div>
                  <div className="bg-red-100 p-3 rounded-lg">
                    <XCircle className="w-8 h-8 text-red-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LGU Valencia Dashboard */}
        {activeTab === 'lgu' && (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                  <Users className="w-8 h-8 text-blue-600" />
                  LGU Valencia - Admin/Employee Management System
                </h1>
                <p className="text-gray-600 mt-1">Dashboard</p>
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-600 transition"
                >
                  <Bell className="w-5 h-5" />
                  Notifications
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-10">
                    <div className="p-4 border-b bg-orange-50">
                      <h3 className="font-semibold text-gray-800">Recent Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map(notif => (
                        <div key={notif.id} className="p-4 border-b hover:bg-gray-50 cursor-pointer">
                          <p className="text-sm text-gray-800">{notif.text}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{lguStats.totalEmployees}</p>
                    <p className="text-sm text-gray-600">Total Employees</p>
                    <p className="text-xs text-gray-400">Active</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{lguStats.presentToday}</p>
                    <p className="text-sm text-gray-600">Present Today</p>
                    <p className="text-xs text-gray-400">On Time</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-500">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{lguStats.pendingDocs}</p>
                    <p className="text-sm text-gray-600">Pending Docs</p>
                    <p className="text-xs text-gray-400">Awaiting</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{lguStats.departments}</p>
                    <p className="text-sm text-gray-600">Departments</p>
                    <p className="text-xs text-gray-400">Active</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-teal-600" />
                  Today's Attendance Summary
                </h2>
                <p className="text-sm text-gray-600 mb-4">Real-time attendance estimate</p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{lguStats.attendance.present}</p>
                    <p className="text-sm text-gray-600">Present</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="bg-yellow-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Clock className="w-6 h-6" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{lguStats.attendance.late}</p>
                    <p className="text-sm text-gray-600">Late</p>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                      <XCircle className="w-6 h-6" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{lguStats.attendance.absent}</p>
                    <p className="text-sm text-gray-600">Absent</p>
                  </div>
                </div>
                <div className="w-full h-48 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Present', value: lguStats.attendance.present },
                          { name: 'Late', value: lguStats.attendance.late },
                          { name: 'Absent', value: lguStats.attendance.absent }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#10B981" />
                        <Cell fill="#F59E0B" />
                        <Cell fill="#EF4444" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 p-4 rounded-lg text-left flex items-center gap-3 transition">
                    <Users className="w-5 h-5" />
                    <span className="font-medium">Add Employee</span>
                  </button>
                  <button className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 p-4 rounded-lg text-left flex items-center gap-3 transition">
                    <FileText className="w-5 h-5" />
                    <span className="font-medium">Create Document</span>
                  </button>
                  <button className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-4 rounded-lg text-left flex items-center gap-3 transition">
                    <Calendar className="w-5 h-5" />
                    <span className="font-medium">Schedule Leave</span>
                  </button>
                  <button className="w-full bg-amber-50 hover:bg-amber-100 text-amber-700 p-4 rounded-lg text-left flex items-center gap-3 transition">
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-medium">Generate Report</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Admin Dashboard */}
        {activeTab === 'admin' && (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Valencia City Admin</h1>
                <p className="text-gray-600 mt-1">Admin Dashboard</p>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition">
                <FileText className="w-5 h-5" />
                Export Report
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="bg-blue-600 text-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-3">
                  <Users className="w-8 h-8" />
                </div>
                <p className="text-3xl font-bold mb-1">{adminStats.totalUsers}</p>
                <p className="text-blue-100 text-sm mb-3">Total Users</p>
                <button className="text-white text-sm hover:underline flex items-center gap-1">
                  View Details →
                </button>
              </div>

              <div className="bg-teal-600 text-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-3">
                  <FileText className="w-8 h-8" />
                </div>
                <p className="text-3xl font-bold mb-1">{adminStats.totalBusinesses}</p>
                <p className="text-teal-100 text-sm mb-3">Total Businesses</p>
                <button className="text-white text-sm hover:underline flex items-center gap-1">
                  View Details →
                </button>
              </div>

              <div className="bg-orange-600 text-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-3">
                  <FileText className="w-8 h-8" />
                </div>
                <p className="text-3xl font-bold mb-1">{adminStats.totalPermits}</p>
                <p className="text-orange-100 text-sm mb-3">Total Permits</p>
                <button className="text-white text-sm hover:underline flex items-center gap-1">
                  View Details →
                </button>
              </div>

              <div className="bg-cyan-600 text-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-3">
                  <DollarSign className="w-8 h-8" />
                </div>
                <p className="text-3xl font-bold mb-1">₱{adminStats.monthlyRevenue.toFixed(2)}</p>
                <p className="text-cyan-100 text-sm mb-3">Monthly Revenue</p>
                <button className="text-white text-sm hover:underline flex items-center gap-1">
                  View Details →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <button className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-left">
                <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                  <CheckCircle className="w-6 h-6 text-orange-600" />
                </div>
                <p className="font-semibold text-gray-800">Approve Businesses</p>
                <p className="text-2xl font-bold text-orange-600 mt-2">0</p>
              </button>

              <button className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-left">
                <div className="bg-cyan-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                  <FileText className="w-6 h-6 text-cyan-600" />
                </div>
                <p className="font-semibold text-gray-800">Approve Permits</p>
                <p className="text-2xl font-bold text-cyan-600 mt-2">0</p>
              </button>

              <button className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-left">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <p className="font-semibold text-gray-800">Manage Users</p>
              </button>

              <button className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition text-left">
                <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                  <TrendingUp className="w-6 h-6 text-gray-600" />
                </div>
                <p className="font-semibold text-gray-800">View Reports</p>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Monthly Revenue Trend</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyRevenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Business Types Distribution</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={businessTypesData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {businessTypesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPrototype;
