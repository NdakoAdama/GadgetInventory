import "./App.css";
import NavBar from "./Components/NavBar";
import SideBar from "./Components/SideBar";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "./Pages/DashboardPage";
import ProductsPage from "./Pages/ProductsPage";
import InventoryPage from "./Pages/InventoryPage";
import PurchaseOrdersPage from "./Pages/PurchaseOrdersPage";
import SalesOrdersPage from "./Pages/SalesOrdersPage";
import ReportsPage from "./Pages/ReportsPage";
import SettingsPage from "./Pages/SettingsPage";

function App() {
  return (
    <div className="bg-[#e6e8ed] min-h-screen">
      {/* Navbar */}
      <NavBar />

      {/* Sidebar */}
      <SideBar />

      {/* Main  */}
      <div className="pt-[80px] p-6 ml-[20%] md:ml-[250px] transition-all">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/purchaseorders" element={<PurchaseOrdersPage />} />
          <Route path="/salesorders" element={<SalesOrdersPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
