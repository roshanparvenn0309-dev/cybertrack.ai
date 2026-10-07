import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Critical', value: 4, color: '#ff4d4d' },
  { name: 'High', value: 8, color: '#ffcc00' },
  { name: 'Medium', value: 15, color: '#ffcc66' },
  { name: 'Low', value: 21, color: '#66ff66' },
];

const SeverityChart: React.FC = () => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md">
      <h2 className="text-white text-lg font-semibold mb-2">Threat Severity Distribution</h2>
      <PieChart width={400} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default SeverityChart;