import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

const RevenueChart = ({ data }) => {
  return (
    <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
      <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Revenue Overview</h3>
      <div className="w-full" style={{ height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3250" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280" 
              style={{ fontSize: '12px' }}
              tick={{ fill: '#9ca3af' }}
            />
            <YAxis 
              stroke="#6b7280" 
              style={{ fontSize: '12px' }}
              tick={{ fill: '#9ca3af' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#252941', 
                border: '1px solid #2d3250',
                borderRadius: '8px',
                color: '#fff'
              }}
              itemStyle={{ color: '#a855f7' }}
              labelStyle={{ color: '#9ca3af' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#a855f7"
              strokeWidth={2}
              fill="url(#colorRevenue)"
              dot={{ fill: '#a855f7', r: 4, strokeWidth: 2, stroke: '#252941' }}
              activeDot={{ r: 6, fill: '#a855f7' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
