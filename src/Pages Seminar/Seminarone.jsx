import React from "react";
import image from '../images/seminar.jpeg'

const backgroundImageUrl = image;

function SeminarPage() {
  return (
    <div
      className="min-h-screen relative bg-cover bg-center flex flex-col items-center justify-center px-6 mt-20 text-white"
      style={{ backgroundImage: `url(${backgroundImageUrl})` }}
    >
      {/* Overlay to darken background */}
      <div className="absolute inset-0 bg-black bg-opacity-60 z-0"></div>

      <div className="relative z-10 max-w-4xl text-center space-y-6 sm:space-y-8 px-4 sm:px-6 md:px-0">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold drop-shadow-lg">
          First Seminar
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-wide drop-shadow-md">
          More Details
        </h2>
        <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto drop-shadow-sm">
          Somalia, officially the Federal Republic of Somalia, is a country located in the Horn of Africa. 
          It is bordered by Ethiopia to the west, Djibouti to the northwest, the Gulf of Aden to the north, 
          the Indian Ocean to the east, and Kenya to the southwest. Somalia has a rich cultural heritage 
          with influences from Arab, African, and Mediterranean civilizations. Its strategic location along 
          the maritime route between the Red Sea and the Indian Ocean has historically made it an important 
          center for trade and commerce.
        </p>
      </div>
    </div>
  );
}

export default SeminarPage;
