import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => setMenuOpen((prev) => !prev);
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="bg-[#FFFBDE] shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <h1 className="text-2xl font-bold text-[#096B68]">Bhuvaneswari</h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-6 text-[#096B68] font-medium items-center">
          <li>
            <a
              href="#home"
              className="hover:text-[#129990] transition-colors duration-200"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-[#129990] transition-colors duration-200"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="hover:text-[#129990] transition-colors duration-200"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-[#129990] transition-colors duration-200"
            >
              Contact
            </a>
          </li>
          <li>
            <a
              href="https://github.com/BhuvaneswariGanagala"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-medium hover:underline"
            >
              GitHub
            </a>
          </li>
        </ul>

        {/* Hamburger Icon */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
          aria-label="Toggle menu"
          onClick={handleToggle}
        >
          <span
            className={`block h-1 w-7 rounded bg-[#096B68] transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-1 w-7 rounded bg-[#096B68] my-1 transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-1 w-7 rounded bg-[#096B68] transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-screen bg-[#FFFBDE] bg-opacity-95 z-40 transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ backdropFilter: "blur(2px)" }}
      >
        <div className="flex justify-between items-center px-4 py-4 border-b border-[#90D1CA]">
          <h1 className="text-2xl font-bold text-[#096B68]">Bhuvaneswari</h1>
          <button
            className="w-10 h-10 flex flex-col justify-center items-center focus:outline-none"
            aria-label="Close menu"
            onClick={handleToggle}
          >
            <span className="block h-1 w-7 rounded bg-[#096B68] rotate-45 translate-y-2 transition-all duration-300"></span>
            <span className="block h-1 w-7 rounded bg-[#096B68] opacity-0 my-1 transition-all duration-300"></span>
            <span className="block h-1 w-7 rounded bg-[#096B68] -rotate-45 -translate-y-2 transition-all duration-300"></span>
          </button>
        </div>
        <ul className="flex flex-col items-center gap-8 mt-12 text-[#096B68] font-semibold text-xl">
          <li>
            <a
              href="#home"
              className="hover:text-[#129990] transition-colors duration-200"
              onClick={handleLinkClick}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-[#129990] transition-colors duration-200"
              onClick={handleLinkClick}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="hover:text-[#129990] transition-colors duration-200"
              onClick={handleLinkClick}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-[#129990] transition-colors duration-200"
              onClick={handleLinkClick}
            >
              Contact
            </a>
          </li>
          <li>
            <a
              href="https://github.com/BhuvaneswariGanagala"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-medium hover:underline"
              onClick={handleLinkClick}
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
