import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';




 const data = [
  { name: 'Jan', purchase: 30, sales: 20 },
  { name: 'Feb', purchase: 60, sales: 50 },
  { name: 'Mar', purchase: 90, sales: 40 },
  { name: 'Apr', purchase: 60, sales: 30 },
  { name: 'May', purchase: 42, sales: 34 },
  { name: 'Jun', purchase: 100, sales: 55 },
  { name: 'Jul', purchase: 90, sales: 45 },
];

function PurchaseandSalesOrderChart() {
  return (
    // <div>PurchaseandSalesOrderChart</div>
    <div className="bg-white rounded-xl shadow p-4 mt-6">
      <h2 className="text-lg font-semibold mb-2">Purchase and Sales Orders</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Line yAxisId="left" type="monotone" dataKey="purchase" stroke="#4c1d95" />
          <Line yAxisId="right" type="monotone" dataKey="sales" stroke="#3b82f6" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PurchaseandSalesOrderChart
