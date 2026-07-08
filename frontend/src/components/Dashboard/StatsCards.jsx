import React from "react";
import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

const StatsCards = ({
  totalTasks = 0,
  completedTasks = 0,
  pendingTasks = 0,
  highPriorityTasks = 0,
}) => {
  const cards = [
    {
      title: "Total Tasks",
      value: totalTasks,
      color: "from-blue-500 to-blue-700",
      icon: <FaTasks size={30} />,
    },
    {
      title: "Completed",
      value: completedTasks,
      color: "from-green-500 to-green-700",
      icon: <FaCheckCircle size={30} />,
    },
    {
      title: "Pending",
      value: pendingTasks,
      color: "from-yellow-500 to-orange-500",
      icon: <FaClock size={30} />,
    },
    {
      title: "High Priority",
      value: highPriorityTasks,
      color: "from-red-500 to-red-700",
      icon: <FaExclamationTriangle size={30} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`bg-gradient-to-r ${card.color} rounded-2xl shadow-xl text-white p-6 transition duration-300 hover:scale-105`}
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-lg">{card.title}</p>
              <h1 className="text-4xl font-bold mt-2">{card.value}</h1>
            </div>

            <div>{card.icon}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;