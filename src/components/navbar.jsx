import React, { useState } from "react";
import logo from "../assets/logo.webp";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", path: "#home" },
    { name: "Products", path: "#products" },
    { name: "About Us", path: "#about-us" },
    { name: "Contact", path: "#contact" }, 
  ];

  return (
    <nav className="fixed top-0 left-0 w-screen z-50 bg-transparent">
      <div className="flex justify-between items-center w-full px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-white/30 backdrop-blur-sm">
            <img
              src={logo}
              alt="Logo"
              className="h-7 w-7 object-contain filter invert"
            />
          </div>
          <span className="text-xl font-semibold text-white">
            Grace Of Earth
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-white text-sm font-medium px-3 py-1 rounded-md hover:border-white border border-transparent transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "≡"}
        </button>
      </div>

    
      {isOpen && (
        <div className="md:hidden w-screen px-6 py-4 space-y-3 bg-white/20 backdrop-blur-sm">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={() => setIsOpen(false)} 
              className="block text-white text-base font-medium px-3 py-2 rounded-md hover:border-white border border-transparent transition"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
