import React from "react";
import {
  MdOutlineInventory2,
  MdAddShoppingCart,
  MdOutlineShoppingCart,
  MdOutlineNotificationImportant,
} from "react-icons/md";

function Dashboard() {
  const dashboards = [
    {
      title: "PRODUCTS",
      icon: <MdOutlineInventory2 size={26} className="text-[#246ded]" />,
      number: "249",
      borderColor: "border-l-4 border-[#246ded]",
    },
    {
      title: "PURCHASE ORDERS",
      icon: <MdAddShoppingCart size={26} className="text-[#f5b84e]" />,
      number: "83",
      borderColor: "border-l-4 border-[#f5b84e]",
    },
    {
      title: "SALES ORDERS",
      icon: <MdOutlineShoppingCart size={26} className="text-[#367851]" />,
      number: "79",
      borderColor: "border-l-4 border-[#367851]",
    },
    {
      title: "INVENTORY ALERTS",
      icon: (
        <MdOutlineNotificationImportant size={26} className="text-[#cc3b42]" />
      ),
      number: "56",
      borderColor: "border-l-4 border-[#cc3b42]",
    },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <h3 className="mt-3 text-lg sm:text-xl font-semibold text-gray-700">
        DASHBOARD
      </h3>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {dashboards.map((dashboard, index) => (
          <div
            key={index}
            className={`bg-white shadow rounded-lg p-4 sm:p-5 flex flex-col justify-between ${dashboard.borderColor}`}
          >
            <div className="flex justify-between items-center">
              <h5 className="text-gray-600 text-xs sm:text-sm font-medium">
                {dashboard.title}
              </h5>
              {dashboard.icon}
            </div>
            <p className="mt-3 sm:mt-4 font-bold text-xl sm:text-2xl text-gray-700">
              {dashboard.number}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
