import { useState, useEffect } from 'react';
import { Search, Filter, ArrowLeft, Mail, Phone, MapPin, Calendar, ShoppingBag, DollarSign, Package } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Table from '../components/common/Table';
import StatusBadge from '../components/common/StatusBadge';
import { customerAPI } from '../services/customerService';
import { toast } from 'react-toastify';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await customerAPI.getAll({ limit: 1000 });
      if (response.success) {
        const customersData = response.data || [];
        setCustomers(Array.isArray(customersData) ? customersData : []);
      } else {
        setCustomers([]);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
      toast.error('Failed to fetch customers');
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewCustomer = async (customerId) => {
    try {
      const response = await customerAPI.getOne(customerId);
      if (response.success) {
        setSelectedCustomer(response.data);
        setShowDetailModal(true);
      }
    } catch (error) {
      toast.error('Failed to load customer details');
      console.error('Error fetching customer:', error);
    }
  };

  const filteredCustomers = Array.isArray(customers)
    ? customers.filter(customer => {
        const matchesSearch = 
          customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          customer.phone?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
        
        return matchesSearch && matchesStatus;
      })
    : [];

  const CustomerDetailModal = ({ customer, onClose }) => {
    if (!customer) return null;

    return (
      <>
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={onClose}
        ></div>

        {/* Modal Container */}
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="min-h-screen px-4 py-6 flex items-start justify-center">
            <div className="bg-[#252941] rounded-xl border border-[#2d3250] w-full max-w-4xl shadow-2xl my-8">
              {/* Header with Back button */}
              <div className="sticky top-0 z-10 bg-[#252941] px-6 py-4 border-b border-[#2d3250] rounded-t-xl">
                <div className="flex flex-col gap-4">
                  {/* Back Button */}
                  <button
                    onClick={onClose}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 border border-purple-500 rounded-lg text-white transition-colors self-start"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    <span className="font-medium">Back to Customers</span>
                  </button>

                  {/* Title - Centered */}
                  <div className="text-center w-full">
                    <h2 className="text-xl md:text-2xl font-bold text-white">Customer Details</h2>
                    <p className="text-gray-400 text-sm md:text-base mt-1">{customer.email}</p>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="p-4 md:p-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 100px)' }}>
                {/* Customer Profile Card */}
                <div className="bg-[#1a1d2e] rounded-lg p-6 border border-[#2d3250]">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-white">
                        {customer.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{customer.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <StatusBadge status={customer.status} />
                        <span className="text-sm text-gray-400">
                          Member since {new Date(customer.createdAt).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-purple-500/20 rounded-lg">
                        <ShoppingBag className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Total Orders</p>
                        <p className="text-2xl font-bold text-white">{customer.orderCount || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-green-500/20 rounded-lg">
                        <DollarSign className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Total Spent</p>
                        <p className="text-2xl font-bold text-white">${(customer.totalSpent || 0).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-500/20 rounded-lg">
                        <Package className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Avg Order Value</p>
                        <p className="text-2xl font-bold text-white">
                          ${customer.orderCount > 0 ? ((customer.totalSpent || 0) / customer.orderCount).toFixed(2) : '0.00'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Contact Information</h3>
                  <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250] space-y-3">
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Email Address</p>
                        <p className="text-gray-200">{customer.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Phone Number</p>
                        <p className="text-gray-200">{customer.phone || 'Not provided'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Address</p>
                        {customer.address?.street ? (
                          <div className="text-gray-200">
                            <p>{customer.address.street}</p>
                            <p>{customer.address.city}, {customer.address.state} {customer.address.zipCode}</p>
                            <p>{customer.address.country}</p>
                          </div>
                        ) : (
                          <p className="text-gray-200">Not provided</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Registration Date</p>
                        <p className="text-gray-200">
                          {new Date(customer.createdAt).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Orders */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Recent Orders</h3>
                  {customer.recentOrders && customer.recentOrders.length > 0 ? (
                    <div className="bg-[#1a1d2e] rounded-lg overflow-hidden border border-[#2d3250]">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                          <thead className="bg-[#2d3250]">
                            <tr>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Order ID</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Products</th>
                              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Amount</th>
                              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Date</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#2d3250]">
                            {customer.recentOrders.map((order) => (
                              <tr key={order._id} className="hover:bg-[#252941] transition-colors">
                                <td className="px-4 py-3 text-gray-200 font-medium">{order.orderId}</td>
                                <td className="px-4 py-3 text-gray-200">
                                  {order.items?.map(item => item.product?.name).join(', ') || 'N/A'}
                                </td>
                                <td className="px-4 py-3 text-right text-white font-medium">${order.totalAmount?.toFixed(2)}</td>
                                <td className="px-4 py-3 text-center">
                                  <StatusBadge status={order.status} />
                                </td>
                                <td className="px-4 py-3 text-right text-gray-400">
                                  {new Date(order.createdAt).toLocaleDateString('en-US', { 
                                    month: 'short', 
                                    day: 'numeric',
                                    year: 'numeric'
                                  })}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#1a1d2e] rounded-lg p-8 border border-[#2d3250] text-center">
                      <Package className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                      <p className="text-gray-400">No orders yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading customers...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full">
      <PageHeader
        title="Customers"
        subtitle="Manage your customer relationships"
      />

      {/* Filters */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex items-center bg-[#1a1d2e] border border-[#2d3250] rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="ml-2 bg-transparent outline-none text-sm w-full text-gray-300 placeholder-gray-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-[#1a1d2e] border border-[#2d3250] rounded-lg text-gray-300 outline-none focus:border-purple-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] w-full overflow-hidden">
        <Table headers={['Customer', 'Email', 'Phone', 'Orders', 'Total Spent', 'Status', 'Join Date', 'Actions']}>
          {filteredCustomers.length === 0 ? (
            <tr>
              <td colSpan="8" className="px-6 py-8 text-center text-gray-400">
                No customers found
              </td>
            </tr>
          ) : (
            filteredCustomers.map((customer) => (
              <tr key={customer._id} className="hover:bg-[#2d3250] transition-colors">
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-medium text-white">
                        {customer.name?.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-white">{customer.name}</span>
                  </div>
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-300">
                  {customer.email}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                  {customer.phone || 'N/A'}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                  {customer.orderCount || 0}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                  ${(customer.totalSpent || 0).toFixed(2)}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <StatusBadge status={customer.status} />
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-400">
                  {new Date(customer.createdAt).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <button 
                    onClick={() => handleViewCustomer(customer._id)}
                    className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </Table>
      </div>

      {/* Customer Detail Modal */}
      {showDetailModal && (
        <CustomerDetailModal 
          customer={selectedCustomer} 
          onClose={() => {
            setShowDetailModal(false);
            setSelectedCustomer(null);
          }} 
        />
      )}
    </div>
  );
};

export default Customers;
