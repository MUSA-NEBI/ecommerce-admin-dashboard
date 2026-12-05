import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SalesChart = ({ data }) => {
  return (
    <div className="bg-[#252941] rounded-xl shadow-lg border border-[#2d3250] p-4 sm:p-6 w-full overflow-hidden">
      <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Sales by Category</h3>
      <div className="w-full" style={{ height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" stopOpacity={1}/>
                <stop offset="100%" stopColor="#7c3aed" stopOpacity={1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3250" />
            <XAxis 
              dataKey="category" 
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
              cursor={{ fill: '#2d3250' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
            <Bar 
              dataKey="sales" 
              fill="url(#colorBar)" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
