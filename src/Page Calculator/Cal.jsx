import { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") return setInput("");
    if (value === "⌫") return setInput(input.slice(0, -1));
    if (value === "=") {
      try {
        const result = eval(input.replace(/×/g, "*").replace(/÷/g, "/"));
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
      return;
    }
    setInput(input + value);
  };

  const buttons = [
    "C", "⌫", "÷", "×",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", 
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-xs bg-gray-800 rounded-lg shadow-md p-3">
        <div className="bg-black text-white text-xl p-3 mb-3 rounded h-14 flex items-center justify-end overflow-x-auto">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() => handleClick(btn)}
              className={`py-2 text-sm rounded-md transition 
                ${btn === "C" || btn === "⌫"
                  ? "bg-red-500 hover:bg-red-600"
                  : btn === "="
                  ? "col-span-1 bg-green-500 hover:bg-green-600"
                  : ["÷", "×", "-", "+"].includes(btn)
                  ? "bg-indigo-500 hover:bg-indigo-600"
                  : "bg-gray-700 hover:bg-gray-600"
                }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calculator;
