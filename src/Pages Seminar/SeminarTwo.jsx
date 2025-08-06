import React from "react";
import image from '../images/seminar.jpeg'; // use the same image or update as needed

const backgroundImageUrl = image;

function SeminarTwo() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-6 text-white"
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
    >
      {/* Overlay to darken background */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      <div className="relative max-w-4xl text-center space-y-8">
        <h1 className="text-6xl font-extrabold drop-shadow-lg">
          Second Seminar
        </h1>
        <h2 className="text-3xl font-semibold tracking-wide drop-shadow-md">
          More Details
        </h2>
        <p className="text-lg leading-relaxed max-w-3xl mx-auto drop-shadow-sm">
          The Second Seminar focuses on development strategies in East Africa, particularly in Somalia. 
          It aims to bring together thinkers, entrepreneurs, and policy makers to explore sustainable 
          solutions in education, technology, and business. The event emphasizes Somalia’s potential 
          in digital innovation and regional cooperation.
        </p>
      </div>
    </div>
  );
}

export default SeminarTwo;
