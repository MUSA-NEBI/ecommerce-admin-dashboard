const OrderStatus = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
      <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Order Status</h3>
      <div className="space-y-3 sm:space-y-4">
        {data.map((item) => {
          const percentage = (item.count / total) * 100;
          return (
            <div key={item.status}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-medium" style={{ color: '#e5e7eb' }}>{item.status}</span>
                <span className="text-xs sm:text-sm font-semibold text-white">{item.count}</span>
              </div>
              <div className="w-full bg-[#1a1d2e] rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-300 shadow-sm"
                  style={{ 
                    width: `${percentage}%`,
                    backgroundColor: item.color,
                    boxShadow: `0 0 8px ${item.color}40`
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 sm:mt-6 pt-4 border-t border-[#2d3250]">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm font-medium" style={{ color: '#e5e7eb' }}>Total Orders</span>
          <span className="text-base sm:text-lg font-bold text-white">{total}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderStatus;
