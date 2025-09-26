import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Laptop", value: 10, fill: "#4285F4" },
  { name: "Phone", value: 8, fill: "#FBC02D" },
  { name: "Monitor", value: 6, fill: "#388E3C" },
  { name: "Headphones", value: 4, fill: "#E53935" },
  { name: "Camera", value: 2, fill: "#673AB7" },
];

function TopProductsChart() {
  return (
    <div className="bg-white rounded-xl shadow h-[20rem] sm:h-[24rem] p-4 sm:p-6">
      <h2 className="mb-2 text-base sm:text-lg font-semibold">
        Top 5 Products
      </h2>

      <div className="w-full h-[85%] overflow-x-auto">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default TopProductsChart;
