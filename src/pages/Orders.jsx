import { useState, useEffect } from 'react';
import { Search, Filter, Download, Eye, Package, Truck, CheckCircle, XCircle } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Table from '../components/common/Table';
import StatusBadge from '../components/common/StatusBadge';
import { orderAPI } from '../services/orderService';
import { toast } from 'react-toastify';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAll({ limit: 1000 });
      if (response.success) {
        const ordersData = response.data || [];
        setOrders(Array.isArray(ordersData) ? ordersData : []);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to fetch orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await orderAPI.update(orderId, { status: newStatus });
      if (response.success) {
        toast.success(`Order status updated to ${newStatus}`);
        // Update the order in the list
        setOrders(orders.map(o => o._id === orderId ? response.data : o));
        // Update the selected order if it's currently viewed
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder(response.data);
        }
      }
    } catch (error) {
      toast.error('Failed to update order status');
      console.error('Error updating order:', error);
    }
  };

  const filteredOrders = Array.isArray(orders)
    ? orders.filter(order => {
        const matchesSearch = 
          order.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.customer?.email?.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        
        return matchesSearch && matchesStatus;
      })
    : [];

  const exportOrders = () => {
    const csv = [
      ['Order ID', 'Customer', 'Email', 'Items', 'Total', 'Status', 'Payment', 'Date'],
      ...filteredOrders.map(order => [
        order.orderId,
        order.customer?.name || 'N/A',
        order.customer?.email || 'N/A',
        order.items?.length || 0,
        `$${order.totalAmount?.toFixed(2)}`,
        order.status,
        order.paymentStatus,
        new Date(order.createdAt).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success('Orders exported successfully');
  };

  const StatusButton = ({ order, status, icon: Icon, label, color }) => (
    <button
      onClick={() => updateOrderStatus(order._id, status)}
      disabled={order.status === status}
      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
        order.status === status
          ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
          : `${color} hover:opacity-80`
      }`}
    >
      <Icon className="w-3.5 h-3.5" />
      {label}
    </button>
  );

  const OrderDetailModal = ({ order, onClose }) => {
    if (!order) return null;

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
            <div className="bg-[#252941] rounded-xl border border-[#2d3250] w-full max-w-5xl shadow-2xl my-8">
              {/* Header with Back button */}
              <div className="sticky top-0 z-10 bg-[#252941] px-6 py-4 border-b border-[#2d3250] rounded-t-xl">
                <div className="flex flex-col items-center gap-4">
                  {/* Back Button */}
                  <button
                    onClick={onClose}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 border border-purple-500 rounded-lg text-white transition-colors self-start"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="font-medium">Back to Orders</span>
                  </button>

                  {/* Title - Centered */}
                  <div className="text-center w-full">
                    <h2 className="text-xl md:text-2xl font-bold text-white">Order Details</h2>
                    <p className="text-gray-400 text-sm md:text-base mt-1">Order #{order.orderId}</p>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="p-4 md:p-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 100px)' }}>
                {/* Current Status Badge */}
                <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Current Status</p>
                      <StatusBadge status={order.status} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Order Date</p>
                      <p className="text-white font-medium">{new Date(order.createdAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</p>
                    </div>
                  </div>
                </div>

                {/* Order Status Actions */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Update Order Status</h3>
                  <div className="bg-[#1a1d2e] rounded-lg p-4 border border-[#2d3250]">
                    <div className="flex flex-wrap gap-2">
                      <StatusButton order={order} status="pending" icon={Package} label="Pending" color="bg-yellow-600 text-white" />
                      <StatusButton order={order} status="processing" icon={Package} label="Processing" color="bg-blue-600 text-white" />
                      <StatusButton order={order} status="shipped" icon={Truck} label="Shipped" color="bg-purple-600 text-white" />
                      <StatusButton order={order} status="delivered" icon={CheckCircle} label="Delivered" color="bg-green-600 text-white" />
                      <StatusButton order={order} status="cancelled" icon={XCircle} label="Cancelled" color="bg-red-600 text-white" />
                    </div>
                    <p className="text-xs text-gray-400 mt-3">Click a button to update the order status. Changes are saved immediately.</p>
                  </div>
                </div>

                {/* Customer Info and Shipping Address */}
                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Customer Information</h3>
                    <div className="bg-[#1a1d2e] rounded-lg p-4 space-y-3 border border-[#2d3250]">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Name</p>
                        <p className="text-gray-200 font-medium">{order.customer?.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Email</p>
                        <p className="text-gray-200">{order.customer?.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Phone</p>
                        <p className="text-gray-200">{order.customer?.phone || 'Not provided'}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Shipping Address</h3>
                    <div className="bg-[#1a1d2e] rounded-lg p-4 space-y-1 border border-[#2d3250]">
                      <p className="text-gray-200">{order.shippingAddress?.street}</p>
                      <p className="text-gray-200">{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipCode}</p>
                      <p className="text-gray-200">{order.shippingAddress?.country}</p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Order Items ({order.items?.length || 0})</h3>
                  <div className="bg-[#1a1d2e] rounded-lg overflow-hidden border border-[#2d3250]">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[600px]">
                        <thead className="bg-[#2d3250]">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Product</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Price</th>
                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">Qty</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Subtotal</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#2d3250]">
                          {order.items?.map((item, index) => (
                            <tr key={index} className="hover:bg-[#252941] transition-colors">
                              <td className="px-4 py-3 text-gray-200">{item.product?.name || 'Product deleted'}</td>
                              <td className="px-4 py-3 text-right text-gray-200">${item.price?.toFixed(2)}</td>
                              <td className="px-4 py-3 text-center text-gray-200">{item.quantity}</td>
                              <td className="px-4 py-3 text-right text-white font-medium">${(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Order Summary</h3>
                  <div className="bg-[#1a1d2e] rounded-lg p-4 md:p-6 space-y-3 border border-[#2d3250]">
                    <div className="flex justify-between text-gray-300">
                      <span>Subtotal</span>
                      <span>${order.totalAmount?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Shipping</span>
                      <span>$0.00</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Tax</span>
                      <span>$0.00</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-[#2d3250]">
                      <span>Total</span>
                      <span>${order.totalAmount?.toFixed(2)}</span>
                    </div>
                    <div className="pt-3 border-t border-[#2d3250] space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Payment Method</span>
                        <span className="text-gray-200 font-medium capitalize">{order.paymentMethod}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Payment Status</span>
                        <span className={`font-semibold ${order.paymentStatus === 'paid' ? 'text-green-400' : 'text-yellow-400'}`}>
                          {order.paymentStatus?.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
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
        <div className="text-gray-400">Loading orders...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full">
      <PageHeader
        title="Orders"
        subtitle="Manage customer orders and fulfillment"
        action={
          <button 
            onClick={exportOrders}
            className="flex items-center gap-2 px-4 py-2 border border-[#2d3250] rounded-lg hover:bg-[#2d3250] transition-colors text-gray-300"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        }
      />

      {/* Filters */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex items-center bg-[#1a1d2e] border border-[#2d3250] rounded-lg px-4 py-2">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by order number, customer name, or email..."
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
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] w-full overflow-hidden">
        <Table headers={['Order #', 'Customer', 'Items', 'Amount', 'Payment', 'Status', 'Date', 'Actions']}>
          {filteredOrders.length === 0 ? (
            <tr>
              <td colSpan="8" className="px-6 py-8 text-center text-gray-400">
                No orders found
              </td>
            </tr>
          ) : (
            filteredOrders.map((order) => (
              <tr key={order._id} className="hover:bg-[#2d3250] transition-colors">
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                  {order.orderId}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                  <div>
                    <div>{order.customer?.name}</div>
                    <div className="text-xs text-gray-400">{order.customer?.email}</div>
                  </div>
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-300">
                  {order.items?.length || 0} item(s)
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                  ${order.totalAmount?.toFixed(2)}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.paymentStatus === 'paid' 
                      ? 'bg-green-900 text-green-300' 
                      : 'bg-yellow-900 text-yellow-300'
                  }`}>
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-400">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                  <button 
                    onClick={() => {
                      setSelectedOrder(order);
                      setShowDetailModal(true);
                    }}
                    className="flex items-center gap-1 text-purple-400 hover:text-purple-300 font-medium transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </Table>
      </div>

      {/* Order Detail Modal */}
      {showDetailModal && (
        <OrderDetailModal 
          order={selectedOrder} 
          onClose={() => {
            setShowDetailModal(false);
            setSelectedOrder(null);
          }} 
        />
      )}
    </div>
  );
};

export default Orders;
