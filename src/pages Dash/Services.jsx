import Side from "./Side"

function Services()
{
    return <div className="flex">

    <Side/>
 <div className="flex-1 p-6 bg-gray-100 min-h-screen flex justify-center items-center">
        <div className="w-full max-w-4xl">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Services
          </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
   
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-md transition">
          <p className="text-gray-500 text-sm">total products</p>
          <h2 className="text-3xl font-bold text-blue-600">150</h2>
          <p className="text-xs text-gray-400 mt-1">available in stock</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-md transition">
          <p className="text-gray-500 text-sm">products sold</p>
          <h2 className="text-3xl font-bold text-green-600">92</h2>
          <p className="text-xs text-gray-400 mt-1">this month</p>
        </div>
        </div>
        </div>
        </div>
        </div>
}
export default Services