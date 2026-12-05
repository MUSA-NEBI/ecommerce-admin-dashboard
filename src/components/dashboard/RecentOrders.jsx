import StatusBadge from '../common/StatusBadge';
import Table from '../common/Table';

const RecentOrders = ({ orders }) => {
  return (
    <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] w-full overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-[#2d3250]">
        <h3 className="text-base sm:text-lg font-semibold text-white">Recent Orders</h3>
      </div>
      <Table headers={['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date']}>
        {orders.map((order) => (
          <tr key={order.id} className="hover:bg-[#2d3250] transition-colors">
            <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium" style={{ color: '#f8fafc' }}>
              {order.id}
            </td>
            <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm" style={{ color: '#e5e7eb' }}>
              {order.customer}
            </td>
            <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm max-w-xs truncate" style={{ color: '#e5e7eb' }}>
              {order.product}
            </td>
            <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium" style={{ color: '#f8fafc' }}>
              ${order.amount}
            </td>
            <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm">
              <StatusBadge status={order.status} />
            </td>
            <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm" style={{ color: '#cbd5e1' }}>
              {order.date}
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
};

export default RecentOrders;
