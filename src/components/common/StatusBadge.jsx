const StatusBadge = ({ status }) => {
  const statusConfig = {
    active: 'bg-green-500/20 text-green-400 border-green-500/30',
    inactive: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
    shipped: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    processing: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    pending: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
    out_of_stock: 'bg-red-500/20 text-red-400 border-red-500/30',
    low_stock: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    sufficient: 'bg-green-500/20 text-green-400 border-green-500/30',
    low: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    out: 'bg-red-500/20 text-red-400 border-red-500/30',
    critical: 'bg-red-500/20 text-red-400 border-red-500/30',
    approved: 'bg-green-500/20 text-green-400 border-green-500/30',
  };

  const displayText = status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
      statusConfig[status] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }`}>
      {displayText}
    </span>
  );
};

export default StatusBadge;
