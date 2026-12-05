import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users as UsersIcon, Package, AlertTriangle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from 'react-toastify';
import PageHeader from '../components/common/PageHeader';
import KPICard from '../components/common/KPICard';
import { analyticsAPI } from '../services/analyticsService';

const Analytics = () => {
  const [dateFilter, setDateFilter] = useState('30days');
  const [loading, setLoading] = useState(true);
  const [revenueData, setRevenueData] = useState(null);
  const [salesData, setSalesData] = useState(null);
  const [customerData, setCustomerData] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const [inventoryData, setInventoryData] = useState(null);

  const COLORS = ['#a855f7', '#8b5cf6', '#ec4899', '#f59e0b', '#3b82f6', '#22c55e'];

  const dateFilterOptions = [
    { value: 'today', label: 'Today' },
    { value: '7days', label: '7 Days' },
    { value: '30days', label: '30 Days' },
    { value: '12months', label: '12 Months' }
  ];

  // Fetch all analytics data
  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const [revenue, sales, customers, orders, inventory] = await Promise.all([
          analyticsAPI.getRevenue({ filter: dateFilter }),
          analyticsAPI.getSales({ filter: dateFilter }),
          analyticsAPI.getCustomers({ filter: dateFilter }),
          analyticsAPI.getOrders({ filter: dateFilter }),
          analyticsAPI.getInventory()
        ]);

        setRevenueData(revenue.data);
        setSalesData(sales.data);
        setCustomerData(customers.data);
        setOrderData(orders.data);
        setInventoryData(inventory.data);
      } catch (error) {
        console.error('Analytics fetch error:', error);
        toast.error('Failed to load analytics data');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [dateFilter]);

  // Format date for display
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    if (dateFilter === '12months') {
      const [year, month] = dateStr.split('-');
      return new Date(year, month - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Calculate average order value
  const avgOrderValue = revenueData?.totalOrders > 0 
    ? revenueData.totalRevenue / revenueData.totalOrders 
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <PageHeader
          title="Analytics"
          subtitle="Track your store performance and insights"
        />
        
        {/* Date Filter */}
        <div className="flex gap-2 flex-wrap">
          {dateFilterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setDateFilter(option.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                dateFilter === option.value
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-[#252941] text-gray-400 hover:bg-[#2d3250] border border-[#2d3250]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <KPICard
          title="Total Revenue"
          value={revenueData?.totalRevenue || 0}
          change={revenueData?.revenueChange || 0}
          period="vs previous period"
          icon={DollarSign}
          format="currency"
          color="purple"
        />
        <KPICard
          title="Total Orders"
          value={revenueData?.totalOrders || 0}
          change={revenueData?.revenueChange || 0}
          period="vs previous period"
          icon={ShoppingCart}
          color="blue"
        />
        <KPICard
          title="Avg Order Value"
          value={avgOrderValue}
          change={revenueData?.revenueChange || 0}
          period="vs previous period"
          icon={TrendingUp}
          format="currency"
          color="green"
        />
        <KPICard
          title="New Customers"
          value={customerData?.newCustomers || 0}
          change={customerData?.customerGrowth || 0}
          period="vs previous period"
          icon={UsersIcon}
          color="orange"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Revenue Trend */}
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Revenue & Orders Trend</h3>
          <div className="w-full" style={{ height: '300px' }}>
            {revenueData?.trendData?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData.trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d3250" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#6b7280" 
                    style={{ fontSize: '12px' }} 
                    tick={{ fill: '#9ca3af' }}
                    tickFormatter={formatDate}
                  />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} tick={{ fill: '#9ca3af' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#252941', 
                      border: '1px solid #2d3250',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    labelFormatter={formatDate}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#a855f7" 
                    strokeWidth={2}
                    name="Revenue ($)"
                    dot={{ fill: '#a855f7', r: 3 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="orders" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Orders"
                    dot={{ fill: '#3b82f6', r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Sales by Category */}
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Sales by Category</h3>
          <div className="w-full" style={{ height: '300px' }}>
            {salesData?.salesByCategory?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData.salesByCategory} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d3250" />
                  <XAxis 
                    dataKey="category" 
                    stroke="#6b7280" 
                    style={{ fontSize: '12px' }} 
                    angle={-45} 
                    textAnchor="end" 
                    height={80} 
                    tick={{ fill: '#9ca3af' }} 
                  />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} tick={{ fill: '#9ca3af' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#252941', 
                      border: '1px solid #2d3250',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Bar dataKey="sales" radius={[8, 8, 0, 0]}>
                    {salesData.salesByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Order Status Distribution */}
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Order Status Distribution</h3>
          <div className="w-full" style={{ height: '300px' }}>
            {orderData?.statusDistribution?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderData.statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ status, percentage }) => `${status}: ${percentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                    nameKey="status"
                  >
                    {orderData.statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#252941', 
                      border: '1px solid #2d3250',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Customer Growth */}
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Customer Growth</h3>
          <div className="w-full" style={{ height: '300px' }}>
            {customerData?.customerTrend?.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={customerData.customerTrend} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d3250" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#6b7280" 
                    style={{ fontSize: '12px' }} 
                    tick={{ fill: '#9ca3af' }}
                    tickFormatter={formatDate}
                  />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} tick={{ fill: '#9ca3af' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#252941', 
                      border: '1px solid #2d3250',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    labelFormatter={formatDate}
                  />
                  <Bar dataKey="count" fill="#22c55e" radius={[8, 8, 0, 0]} name="New Customers" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Inventory & Best Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Inventory Stats */}
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Inventory Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#1a1f36] rounded-lg">
              <div className="flex items-center gap-3">
                <Package className="w-8 h-8 text-purple-500" />
                <div>
                  <p className="text-gray-400 text-sm">Total Products</p>
                  <p className="text-2xl font-bold text-white">{inventoryData?.totalProducts || 0}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#1a1f36] rounded-lg">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-orange-500" />
                <div>
                  <p className="text-gray-400 text-sm">Low Stock</p>
                  <p className="text-2xl font-bold text-white">{inventoryData?.lowStockProducts || 0}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#1a1f36] rounded-lg">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-red-500" />
                <div>
                  <p className="text-gray-400 text-sm">Out of Stock</p>
                  <p className="text-2xl font-bold text-white">{inventoryData?.outOfStockProducts || 0}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#1a1f36] rounded-lg">
              <div className="flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-green-500" />
                <div>
                  <p className="text-gray-400 text-sm">Inventory Value</p>
                  <p className="text-2xl font-bold text-white">
                    ${(inventoryData?.inventoryValue || 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Best Selling Products */}
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Best Selling Products</h3>
          <div className="space-y-3">
            {salesData?.bestSellingProducts?.length > 0 ? (
              salesData.bestSellingProducts.slice(0, 5).map((product, index) => (
                <div 
                  key={product.id} 
                  className="flex items-center justify-between p-3 bg-[#1a1f36] rounded-lg hover:bg-[#252941] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-white font-medium">{product.name}</p>
                      <p className="text-gray-400 text-sm">{product.quantity} sold</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-500 font-semibold">${product.revenue.toLocaleString()}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-8">
                No sales data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top Customers */}
      {customerData?.topCustomers?.length > 0 && (
        <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Top Customers</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2d3250]">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Rank</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Customer</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Email</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium text-sm">Orders</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium text-sm">Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {customerData.topCustomers.map((customer, index) => (
                  <tr key={customer.id} className="border-b border-[#1a1f36] hover:bg-[#1a1f36] transition-colors">
                    <td className="py-3 px-4">
                      <span className="text-purple-500 font-bold">#{index + 1}</span>
                    </td>
                    <td className="py-3 px-4 text-white font-medium">{customer.name}</td>
                    <td className="py-3 px-4 text-gray-400">{customer.email}</td>
                    <td className="py-3 px-4 text-right text-white">{customer.orderCount}</td>
                    <td className="py-3 px-4 text-right text-green-500 font-semibold">
                      ${customer.totalSpent.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
