import React from "react";
import {
  MdOutlineInventory,
  MdOutlineDashboard,
  MdOutlineInventory2,
  MdAddShoppingCart,
  MdOutlineShoppingCart,
  MdInsertChartOutlined,
  MdOutlineSettings,
} from "react-icons/md";
import { Link } from "react-router-dom";

function SideBar() {
  const menues = [
    {
      icon: <MdOutlineDashboard size={24} />,
      title: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: <MdOutlineInventory2 size={24} />,
      title: "Products",
      path: "/products",
    },
    {
      icon: <MdOutlineInventory size={24} />,
      title: "Inventory",
      path: "/inventory",
    },
    {
      icon: <MdAddShoppingCart size={24} />,
      title: "Purchase Orders",
      path: "/purchaseorders",
    },
    {
      icon: <MdOutlineShoppingCart size={24} />,
      title: "Sales Orders",
      path: "/salesorders",
    },
    {
      icon: <MdInsertChartOutlined size={24} />,
      title: "Reports",
      path: "/reports",
    },
    {
      icon: <MdOutlineSettings size={24} />,
      title: "Settings",
      path: "/settings",
    },
  ];
  return (
    <div className="fixed z-50 top-0 left-0 h-screen w-[20%] bg-[#22242e] text-[#9698ab] p-5 space-y-[40px]">
      <div className="flex gap-2 items-center text-xl font-bold p-3">
        <MdOutlineInventory size={24} />
        <span>Inventory</span>
      </div>

      <div className="space-y-4">
        {menues.map((menu, index) => (
          <Link
            key={index}
            className="flex items-center gap-2 p-3 hover:bg-gray-500 cursor-pointer"
            to={menu.path}
          >
            {menu.icon}
            <span>{menu.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SideBar;
