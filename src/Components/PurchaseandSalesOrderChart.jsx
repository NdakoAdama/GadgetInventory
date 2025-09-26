import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", purchase: 30, sales: 20 },
  { name: "Feb", purchase: 60, sales: 50 },
  { name: "Mar", purchase: 90, sales: 40 },
  { name: "Apr", purchase: 60, sales: 30 },
  { name: "May", purchase: 42, sales: 34 },
  { name: "Jun", purchase: 100, sales: 55 },
  { name: "Jul", purchase: 90, sales: 45 },
];

function PurchaseandSalesOrderChart() {
  return (
    <div className="bg-white rounded-xl shadow p-4 sm:p-6 h-[20rem] sm:h-[24rem]">
      <h2 className="text-base sm:text-lg font-semibold mb-2">
        Purchase and Sales Orders
      </h2>
      <div className="w-full h-[85%] overflow-x-auto">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 10 }} />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 10 }}
            />
            <Tooltip />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="purchase"
              stroke="#4c1d95"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="sales"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PurchaseandSalesOrderChart;
