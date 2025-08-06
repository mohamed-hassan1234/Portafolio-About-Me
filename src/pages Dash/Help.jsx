import Side from "./Side";

function Help() {
  function Change() {
    const color= document.body.style.backgroundColor 
    document.body.style.backgroundColor = color === 'white'?'black':'white'
    // color === "white" ?'black':"white"
  }

  return (<>
  <Side/>
    <div className="ml-[300px] p-6 min-h-screen space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">setting</h2>
      <button  className="w-full max-w-xs bg-gray-800 text-white py-3 rounded-md shadow hover:bg-gray-900 transition cursor-pointer" type="button"   onClick={Change} > Change backgroundColor
      </button> <br /> 
      <button className="w-full max-w-xs bg-blue-600 text-white py-3 rounded-md shadow hover:bg-blue-700 transition" type="button" > change language
      </button> <br />
      <button className="w-full max-w-xs bg-green-600 text-white py-3 rounded-md shadow hover:bg-green-700 transition"  type="button" >Setup profile  </button>
    </div>
    </>
  );
}
export default Help