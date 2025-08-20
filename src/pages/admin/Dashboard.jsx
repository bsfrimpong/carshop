import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, DollarSign, ShoppingBag, Users, AlertTriangle, BarChart2, PlusCircle, TrendingUp, TrendingDown, Car, CreditCard, Clock, CheckCircle } from 'lucide-react';
import { getDashboardStats } from '../../services/Order';
import SalesChart from '../../components/admin/SalesChart';

const Dashboard = () => {
  // Demo data for Global Holdings vehicle dealership
  const demoStats = {
    totalRevenue: 2580000.65, // Higher amounts for vehicle sales
    totalOrders: 47, // Vehicle purchase requests
    avgOrderValue: 54893.64, // Average vehicle price
    totalCustomers: 124,
    lowStockItems: 3,
    pendingPurchaseRequests: 12,
    revenueChange: 22.3,
    ordersChange: 15.8,
    customersChange: 18.4,
    salesData: [
      { month: 'Jan', revenue: 420000 },
      { month: 'Feb', revenue: 380000 },
      { month: 'Mar', revenue: 510000 },
      { month: 'Apr', revenue: 460000 },
      { month: 'May', revenue: 590000 },
      { month: 'Jun', revenue: 650000 },
    ],
    recentPurchaseRequests: [
      { 
        id: 'REQ-001', 
        date: '2025-07-21', 
        customer: 'Dr. Kwame Asante', 
        vehicle: '2024 BYD Atto 3', 
        amount: 45000, 
        status: 'Payment Verification',
        transactionCode: 'TXN789123'
      },
      { 
        id: 'REQ-002', 
        date: '2025-07-20', 
        customer: 'Sarah Mensah', 
        vehicle: '2024 Tesla Model Y', 
        amount: 67500, 
        status: 'Bank Details Sent',
        transactionCode: null
      },
      { 
        id: 'REQ-003', 
        date: '2025-07-20', 
        customer: 'Major James Osei', 
        vehicle: '2024 BYD Seal', 
        amount: 52000, 
        status: 'Completed',
        transactionCode: 'TXN456789'
      },
      { 
        id: 'REQ-004', 
        date: '2025-07-19', 
        customer: 'Dr. Akosua Frimpong', 
        vehicle: '2024 BYD Tang', 
        amount: 58000, 
        status: 'Processing Request',
        transactionCode: null
      },
    ]
  };

  const [stats, setStats] = useState(demoStats); // Initialize with demoStats instead of null
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load dashboard stats:', err);
        // Keep using demoStats - don't set stats to null
        setStats(demoStats);
      } finally {
        setLoading(false);
      }
    };
  
    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="bg-gray-900 border border-red-500 text-red-300 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      </div>
    );
  }

  // Ensure we always have valid stats
  const displayStats = stats || demoStats;

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Global Holdings Admin</h1>
            <p className="text-gray-300 mt-1">Vehicle Sales & Purchase Management</p>
          </div>
          <div className="flex space-x-3">
            <Link
              to="/admin/add-product"
              className="inline-flex items-center px-4 py-2 border-2 border-white rounded-md text-white bg-transparent hover:bg-white hover:text-black transition-all"
            >
              <Car className="mr-2 h-5 w-5" />
              Add Vehicle
            </Link>
            <Link
              to="/admin/purchase-requests"
              className="inline-flex items-center px-4 py-2 border-2 border-white rounded-md text-black bg-white hover:bg-black hover:text-white transition-all"
            >
              <CreditCard className="mr-2 h-5 w-5" />
              Purchase Requests
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Revenue"
            value={`$${displayStats.totalRevenue?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`}
            icon={<DollarSign className="h-8 w-8 text-white" />}
            change={displayStats.revenueChange}
            trend={displayStats.revenueChange >= 0 ? 'up' : 'down'}
          />
          <StatCard
            title="Vehicle Sales"
            value={displayStats.totalOrders || 0}
            icon={<Car className="h-8 w-8 text-white" />}
            change={displayStats.ordersChange}
            trend={displayStats.ordersChange >= 0 ? 'up' : 'down'}
          />
          <StatCard
            title="Avg. Sale Value"
            value={`$${displayStats.avgOrderValue?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`}
            icon={<BarChart2 className="h-8 w-8 text-white" />}
          />
          <StatCard
            title="Pending Requests"
            value={displayStats.pendingPurchaseRequests || 0}
            icon={<Clock className="h-8 w-8 text-white" />}
            urgent={true}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Chart */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl lg:col-span-2">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Monthly Sales Overview</h2>
              <div className="h-80">
                <SalesChart data={displayStats.salesData || []} />
              </div>
            </div>
          </div>

          {/* Quick Actions & Alerts */}
          <div className="space-y-6">
            {/* Low Stock Alert */}
            <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-white">Inventory Alert</h2>
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-yellow-400 mr-1" />
                    <span className="text-yellow-400 font-medium">{displayStats.lowStockItems || 0} low stock</span>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-4">Some vehicles need restocking or have availability issues.</p>
                <Link
                  to="/admin/inventory"
                  className="inline-flex items-center px-4 py-2 border-2 border-white text-sm font-medium rounded-md text-white bg-transparent hover:bg-white hover:text-black transition-all"
                >
                  View Inventory
                </Link>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl">
              <div className="p-6">
                <h2 className="text-lg font-semibold text-white mb-4">Today's Activity</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">New Requests</span>
                    <span className="text-white font-medium">3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Completed Sales</span>
                    <span className="text-white font-medium">1</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Pending Verifications</span>
                    <span className="text-yellow-400 font-medium">2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Purchase Requests */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl mt-6">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Purchase Requests</h2>
              <Link
                to="/admin/purchase-requests"
                className="text-white hover:text-gray-300 text-sm font-medium"
              >
                View All Requests
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-black">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Request ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Vehicle
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-gray-900 divide-y divide-gray-700">
                  {(displayStats.recentPurchaseRequests || []).map((request) => (
                    <tr key={request.id} className="hover:bg-gray-800">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                        <Link to={`/admin/purchase-requests/${request.id}`} className="hover:text-gray-300">
                          {request.id}
                        </Link>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {new Date(request.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                        {request.customer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {request.vehicle}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                        ${request.amount?.toLocaleString() || '0'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            request.status === 'Completed'
                              ? 'bg-green-900 text-green-300'
                              : request.status === 'Payment Verification'
                              ? 'bg-yellow-900 text-yellow-300'
                              : request.status === 'Bank Details Sent'
                              ? 'bg-blue-900 text-blue-300'
                              : 'bg-gray-700 text-gray-300'
                          }`}
                        >
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            to="/admin/inventory"
            className="bg-gray-900 border border-gray-700 hover:border-white p-4 rounded-lg text-center transition-all group"
          >
            <Package className="h-8 w-8 mx-auto mb-2 text-white group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-medium">Manage Inventory</h3>
            <p className="text-gray-400 text-sm">View & edit vehicles</p>
          </Link>

          <Link
            to="/admin/purchase-requests"
            className="bg-gray-900 border border-gray-700 hover:border-white p-4 rounded-lg text-center transition-all group"
          >
            <CreditCard className="h-8 w-8 mx-auto mb-2 text-white group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-medium">Purchase Requests</h3>
            <p className="text-gray-400 text-sm">Verify payments</p>
          </Link>

          <Link
            to="/admin/customers"
            className="bg-gray-900 border border-gray-700 hover:border-white p-4 rounded-lg text-center transition-all group"
          >
            <Users className="h-8 w-8 mx-auto mb-2 text-white group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-medium">Customers</h3>
            <p className="text-gray-400 text-sm">Manage customer data</p>
          </Link>

          <Link
            to="/admin/reports"
            className="bg-gray-900 border border-gray-700 hover:border-white p-4 rounded-lg text-center transition-all group"
          >
            <BarChart2 className="h-8 w-8 mx-auto mb-2 text-white group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-medium">Reports</h3>
            <p className="text-gray-400 text-sm">Sales analytics</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

// Updated Stat Card Component
const StatCard = ({ title, value, icon, change, trend, urgent }) => {
  return (
    <div className={`bg-gray-900 border ${urgent ? 'border-yellow-500' : 'border-gray-700'} rounded-lg shadow-2xl p-6`}>
      <div className="flex justify-between">
        <div>
          <p className="text-sm font-medium text-gray-300 mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          
          {change !== undefined && (
            <div className="flex items-center mt-2">
              {trend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-400 mr-1" />
              )}
              <span
                className={`text-sm font-medium ${
                  trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {change}%
              </span>
            </div>
          )}
        </div>
        <div className={`bg-black rounded-full p-3 ${urgent ? 'animate-pulse' : ''}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;