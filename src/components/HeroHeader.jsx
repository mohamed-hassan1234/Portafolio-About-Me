import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // You can install lucide-react or replace with any icons you like

const HeroHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="absolute top-0 left-0 w-full bg-gray-100 z-20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-black">
          <Link to="/">Mohamed</Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-black font-medium">
          <Link to="/" className="hover:text-cyan-600 transition duration-200">Home</Link>
          <Link to="/about" className="hover:text-cyan-600 transition duration-200">About</Link>
          <Link to="/contact" className="hover:text-cyan-600 transition duration-200">Contact</Link>
        </nav>

        {/* Mobile Hamburger Icon */}
        <button onClick={toggleMenu} className="md:hidden text-black">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-2 bg-white rounded-md shadow-md px-4 py-3 text-black font-medium">
          <Link to="/" onClick={toggleMenu} className="block hover:text-cyan-600">Home</Link>
          <Link to="/about" onClick={toggleMenu} className="block hover:text-cyan-600">About</Link>
          <Link to="/contact" onClick={toggleMenu} className="block hover:text-cyan-600">Contact</Link>
        </div>
      )}
    </header>
  );
};

export default HeroHeader;
