const Table = ({ headers, children }) => {
  return (
    <div className="overflow-x-auto w-full">
      <table className="min-w-full divide-y divide-[#2d3250]">
        <thead className="bg-[#1a1d2e]">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="px-4 sm:px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                style={{ color: '#cbd5e1' }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-[#252941] divide-y divide-[#2d3250]">
          {children}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
