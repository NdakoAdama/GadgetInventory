import React from 'react'
import { BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer } from 'recharts'


const data =[
    {name:"Laptop",value: "10", fill:"#4285F4"},
    {name:"Phone", value: 8, fill: "#FBC02D"},
    {name: "Monitor", value: 6, fill: "#388E3C" },
    {name: "Headphones", value: 4, fill: "#E53935"},
    {name: "Camera", value: 2, fill: "#673AB7"},
];
function TopProductsChart() {
  return (
    // <div>TopProductsChart</div>
    <div className="bg-white rounded-xl shadow w-[50%] h-80 mx-10 ml-[30%] p-6">
      <h2 className="text-gray-400 text-lg font-semibold m-5">Top 5 Products</h2>
      <ResponsiveContainer width="70%" height="85%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default TopProductsChart