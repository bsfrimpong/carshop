import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SalesChart = ({ data }) => {
  const [dataKey, setDataKey] = useState('revenue');
  
  // If no data is provided, show demo data
  const chartData = data || [
    { month: 'Jan', revenue: 1200, orders: 17 },
    { month: 'Feb', revenue: 1900, orders: 28 },
    { month: 'Mar', revenue: 1500, orders: 22 },
    { month: 'Apr', revenue: 2100, orders: 31 },
    { month: 'May', revenue: 1800, orders: 26 },
    { month: 'Jun', revenue: 2400, orders: 35 },
    { month: 'Jul', revenue: 2200, orders: 32 },
    { month: 'Aug', revenue: 1700, orders: 25 },
    { month: 'Sep', revenue: 1900, orders: 27 },
    { month: 'Oct', revenue: 2300, orders: 34 },
    { month: 'Nov', revenue: 2500, orders: 36 },
    { month: 'Dec', revenue: 2800, orders: 40 },
  ];
  
  const formatTooltip = (value) => {
    if (dataKey === 'revenue') {
      return [`$${value}`, 'Revenue'];
    }
    return [value, 'Orders'];
  };
  
  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Monthly Sales {new Date().getFullYear()}</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setDataKey('revenue')}
            className={`px-3 py-1 text-sm rounded-md ${
              dataKey === 'revenue'
                ? 'bg-blue-100 text-blue-700 font-medium'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Revenue
          </button>
          <button
            onClick={() => setDataKey('orders')}
            className={`px-3 py-1 text-sm rounded-md ${
              dataKey === 'orders'
                ? 'bg-blue-100 text-blue-700 font-medium'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Orders
          </button>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis 
            tickFormatter={(value) => dataKey === 'revenue' ? `$${value}` : value}
          />
          <Tooltip 
            formatter={formatTooltip} 
            labelFormatter={(label) => `Month: ${label}`}
          />
          <Legend />
          <Bar 
            dataKey={dataKey} 
            fill="#3B82F6" 
            name={dataKey === 'revenue' ? 'Revenue' : 'Orders'}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;