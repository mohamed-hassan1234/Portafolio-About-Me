import React from "react";
import image from '../images/seminar.jpeg'; // use the same background or change it if needed

const backgroundImageUrl = image;

function SeminarThree() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center px-6 text-white"
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
    >
      {/* Overlay to darken background */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      <div className="relative max-w-4xl text-center space-y-8">
        <h1 className="text-6xl font-extrabold drop-shadow-lg">
          Third Seminar
        </h1>
        <h2 className="text-3xl font-semibold tracking-wide drop-shadow-md">
          More Details
        </h2>
        <p className="text-lg leading-relaxed max-w-3xl mx-auto drop-shadow-sm">
          The Third Seminar explores the impact of climate change on the Horn of Africa, highlighting 
          Somalia's unique challenges and opportunities. Experts will discuss resilience strategies, 
          water resource management, and the role of local communities in promoting sustainable development 
          and environmental stewardship across the region.
        </p>
      </div>
    </div>
  );
}

export default SeminarThree;
