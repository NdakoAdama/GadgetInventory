import React from "react";
import Dashboard from "../Components/Dashboard";
import TopProductsChart from "../Components/TopProductsChart";
import PurchaseandSalesOrderChart from "../Components/PurchaseandSalesOrderChart";

function DashboardPage() {
  return (
    <div className="bg-gray-100 min-h-screen p-6 space-y-6">
      <Dashboard />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        <TopProductsChart />
        <PurchaseandSalesOrderChart />
      </div>
    </div>
  );
}

export default DashboardPage;
