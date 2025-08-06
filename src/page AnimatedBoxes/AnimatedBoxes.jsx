import React from "react";

const boxData = [
  {
    id: 1,
    title: "Dashboard",
    description: "Manage your dashboard activities.",
    bg: "bg-gradient-to-r from-purple-700 to-indigo-700",
  },
  {
    id: 2,
    title: "Users",
    description: "View and manage all users.",
    bg: "bg-gradient-to-r from-green-600 to-emerald-600",
  },
  {
    id: 3,
    title: "Products",
    description: "List and update your products.",
    bg: "bg-gradient-to-r from-blue-700 to-cyan-700",
  },
  {
    id: 4,
    title: "Orders",
    description: "Check order status and details.",
    bg: "bg-gradient-to-r from-pink-600 to-rose-600",
  },
  {
    id: 5,
    title: "Reports",
    description: "Track reports and performance.",
    bg: "bg-gradient-to-r from-yellow-600 to-orange-600",
  },
  {
    id: 6,
    title: "Settings",
    description: "Customize app preferences.",
    bg: "bg-gradient-to-r from-gray-700 to-gray-800",
  },
];

function AnimatedBoxes() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-10 mt-10" >
      <h1 className="text-3xl font-bold text-center mb-10">Animated Boxes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {boxData.map((box) => (
          <div
            key={box.id}
            className={`p-6 rounded-xl shadow-lg transform transition duration-300 hover:scale-105 ${box.bg}`}
          >
            <h2 className="text-2xl font-semibold mb-2">{box.title}</h2>
            <p className="text-sm text-gray-100">{box.description}</p>
            <button className="mt-4 px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition">
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnimatedBoxes;
