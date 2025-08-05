import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-[#FFFBDE] shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <h1 className="text-2xl font-bold text-[#096B68]">Bhuvaneswari</h1>

        {/* Navigation Links */}
        <ul className="flex gap-6 text-[#096B68] font-medium">
          <li>
            <a href="#home" className="hover:text-[#129990] transition-colors duration-200">Home</a>
          </li>
          <li>
            <a href="#about" className="hover:text-[#129990] transition-colors duration-200">About</a>
          </li>
          <li>
            <a href="#projects" className="hover:text-[#129990] transition-colors duration-200">Projects</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-[#129990] transition-colors duration-200">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
