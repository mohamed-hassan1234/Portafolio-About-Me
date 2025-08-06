import React from "react";

export default function MagicButton({ children }) {
  return (
    <div
      className="
        bg-gradient-to-r from-purple-900 to-indigo-900
        rounded-xl p-6 shadow-lg cursor-pointer
        transform transition
        hover:scale-[1.05] hover:shadow-indigo-500/75
        text-indigo-300
        select-none
        "
      style={{
        boxShadow: "0 0 15px rgba(132, 0, 255, 0.9), 0 0 30px rgba(132, 0, 255, 0.6)",
      }}
    >
      {children}
    </div>
  );
}
