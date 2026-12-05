import { Headphones, Watch, Footprints, Backpack } from 'lucide-react';

const iconMap = {
  headphones: Headphones,
  watch: Watch,
  shoe: Footprints,
  backpack: Backpack
};

const TopProducts = ({ products }) => {
  return (
    <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
      <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Top Selling Products</h3>
      <div className="space-y-3 sm:space-y-4">
        {products.map((product) => {
          const Icon = iconMap[product.icon] || Headphones;
          return (
            <div key={product.id} className="flex items-center gap-3 sm:gap-4 p-2 rounded-lg hover:bg-[#2d3250] transition-colors">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-br from-purple-600/20 to-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-purple-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-white truncate">{product.name}</p>
                <p className="text-xs" style={{ color: '#cbd5e1' }}>{product.category}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs sm:text-sm font-semibold text-white">${product.revenue.toLocaleString()}</p>
                <p className="text-xs" style={{ color: '#cbd5e1' }}>{product.sales} sales</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopProducts;
