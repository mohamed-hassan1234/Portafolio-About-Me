import React from "react";
import imageOne from "./images/dev.avif";

function Portfolio() {
  return (
    <div className="min-h-screen e text-white mt-[100px] px-6 py-12 max-w-5xl mx-auto flex flex-col justify-between">
      
      <main className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-20 mt-20 flex-grow">
        
        {/* Left Image */}
        <div className="flex-shrink-0 w-full max-w-xs sm:max-w-sm md:max-w-[300px] rounded-lg overflow-hidden shadow-lg">
          <img
            src={imageOne}
            alt="Mohamed Hassan Mohamed"
            className="object-cover w-full h-auto"
          />
        </div>
        
        {/* Right content */}
        <div className="max-w-md text-center md:text-left text-white">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Mohamed Hassan Mohamed
          </h1>
          <p className=" text-base sm:text-lg leading-relaxed">
            I'm currently focused on building full-stack web apps, creating clean UI/UX, learning DevOps practices, and improving performance optimization techniques across the stack.
          </p>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="text-center text-gray-500 text-xs sm:text-sm mt-12">
        &copy; {new Date().getFullYear()} Engmoha. All rights reserved.
      </footer>
    </div>
  );
}

export default Portfolio;
