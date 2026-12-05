import { TrendingUp, TrendingDown } from 'lucide-react';

const KPICard = ({ title, value, change, period, icon: Icon, format = 'number', color = 'purple' }) => {
  const isPositive = change >= 0;
  const formattedValue = format === 'currency' 
    ? `$${value.toLocaleString()}` 
    : value.toLocaleString();

  // Calculate progress percentage (for demo, using absolute change value)
  const progressPercentage = Math.min(Math.abs(change) * 10, 100);
  const circumference = 2 * Math.PI * 35; // radius of 35
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

  const colorClasses = {
    purple: 'from-purple-600 to-purple-400',
    blue: 'from-blue-600 to-blue-400',
    orange: 'from-orange-600 to-orange-400',
    green: 'from-green-600 to-green-400'
  };

  const strokeColors = {
    purple: '#a855f7',
    blue: '#3b82f6',
    orange: '#f97316',
    green: '#22c55e'
  };

  return (
    <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 hover:shadow-xl transition-all w-full min-h-[160px] relative overflow-hidden group">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-purple-600/0 group-hover:from-purple-600/5 group-hover:to-transparent transition-all duration-300" />
      
      <div className="relative flex items-center justify-between gap-4">
        {/* Left side - Text content */}
        <div className="flex-1 space-y-3">
          <h3 className="text-xs sm:text-sm font-medium leading-tight" style={{ color: '#cbd5e1' }}>{title}</h3>
          <p className="text-2xl sm:text-3xl font-bold text-white leading-none">{formattedValue}</p>
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className={`flex items-center gap-1 font-semibold whitespace-nowrap ${
              isPositive ? 'text-green-400' : 'text-red-400'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
              ) : (
                <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />
              )}
              {Math.abs(change)}%
            </span>
            <span className="text-xs" style={{ color: '#94a3b8' }}>{period}</span>
          </div>
        </div>

        {/* Right side - Circular progress with icon */}
        <div className="relative flex-shrink-0">
          <svg className="w-20 h-20 sm:w-24 sm:h-24 transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="40"
              cy="40"
              r="35"
              stroke="#2d3250"
              strokeWidth="6"
              fill="none"
              className="sm:cx-48 sm:cy-48"
            />
            {/* Progress circle */}
            <circle
              cx="40"
              cy="40"
              r="35"
              stroke={strokeColors[color]}
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 sm:cx-48 sm:cy-48"
              style={{
                filter: `drop-shadow(0 0 6px ${strokeColors[color]})`
              }}
            />
          </svg>
          {/* Icon in center */}
          <div className={`absolute inset-0 flex items-center justify-center`}>
            <div className={`p-2.5 sm:p-3 bg-gradient-to-br ${colorClasses[color]} rounded-full`}>
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPICard;
