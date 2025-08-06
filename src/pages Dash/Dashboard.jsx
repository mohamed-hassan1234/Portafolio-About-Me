import Side from "./Side";

function Dashboard() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Side />

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100 min-h-screen flex justify-center items-center">
        <div className="w-full max-w-4xl">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Dashboard Overview
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-500 text-sm">Total Users</p>
              <h2 className="text-3xl font-bold text-blue-600">12</h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow text-center">
              <p className="text-gray-500 text-sm">Total Sales</p>
              <h2 className="text-3xl font-bold text-green-600">$32</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
