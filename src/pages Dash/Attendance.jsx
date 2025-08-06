import Side from "./Side"

function Attendance()
{
    return <div className="flex"> 
    <Side/>
  <div className="flex-1 p-6 bg-gray-100 min-h-screen flex justify-center items-center">
        <div className="w-full max-w-4xl">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
           Attendeance Overview
          </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-md transition">
          <p className="text-gray-500 text-sm">present Today</p>
          <h2 className="text-3xl font-bold text-green-600">38</h2>
          <p className="text-xs text-gray-400 mt-1">employees marked present</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-md transition">
          <p className="text-gray-500 text-sm">absent Today</p>
          <h2 className="text-3xl font-bold text-red-600">7</h2>
          <p className="text-xs text-gray-400 mt-1">employees not marked</p>
        </div>
      </div>
      </div>
    </div>
    </div>
}

export default Attendance