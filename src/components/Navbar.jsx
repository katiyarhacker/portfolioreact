import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg z-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <div className="text-white font-bold text-xl">
            MyPortfolio
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 text-white font-medium">

            <a href="#home" className="hover:text-yellow-300">
              Home
            </a>

            <a href="#about" className="hover:text-yellow-300">
              About
            </a>

            <a href="#skills" className="hover:text-yellow-300">
              Skills
            </a>

            <a href="#projects" className="hover:text-yellow-300">
              Projects
            </a>

            <a href="#contact" className="hover:text-yellow-300">
              Contact
            </a>

          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">

            <button
              onClick={() => setOpen(!open)}
              className="text-white text-2xl"
            >
              {open ? "✖" : "☰"}
            </button>

          </div>

        </div>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-indigo-600 text-white px-4 py-4 space-y-3">

          <a href="#home" className="block hover:text-yellow-300">
            Home
          </a>

          <a href="#about" className="block hover:text-yellow-300">
            About
          </a>

          <a href="#skills" className="block hover:text-yellow-300">
            Skills
          </a>

          <a href="#projects" className="block hover:text-yellow-300">
            Projects
          </a>

          <a
            href="/ANUPAM KATIYAR.docx"
            download
            className=" block hover:text-yellow-300"
          >
            Resume
          </a>

          <a href="#contact" className="block hover:text-yellow-300">
            Contact
          </a>

        </div>
      )}
    </nav>
  );
}