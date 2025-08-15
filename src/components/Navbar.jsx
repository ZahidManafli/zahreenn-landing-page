import { Link } from "react-router-dom";
import React, { useState } from "react";
import logo from "../assets/images/zahreenn.png";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const goToPortal = () => {
    window.open("http://167.86.97.169:3000/", "_self");
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="flex fixed z-30 w-full justify-between items-center bg-white text-cyan-600 px-6 py-3 shadow-md">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src={logo}
          alt="Zahreenn Logo"
          className="w-20 h-20 object-contain"
        />
        <span className="text-xl text-cyan-600 baskervville-400 edu-nsw-act-cursive-400">
          Zahreenn
        </span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6">
        <Link to="/" className=".baskervville-400 flex items-center hover:text-cyan-900 transition">
          Ana Səhifə
        </Link>
        <Link to="/about" className=".baskervville-400 flex items-center hover:text-cyan-900 transition">
          Haqqımızda
        </Link>
        <Link to="/contact" className=".baskervville-400 flex items-center hover:text-cyan-900 transition">
          Əlaqə
        </Link>
        <button
          onClick={goToPortal}
          className=".baskervville-400 bg-cyan-600 cursor-pointer text-white px-5 py-2 rounded-md hover:bg-cyan-700 transition"
        >
          Portala keçid
        </button>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button onClick={toggleMenu} className="text-2xl focus:outline-none">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-6 md:hidden">
          <Link
            to="/"
            onClick={toggleMenu}
            className="hover:text-cyan-900 transition"
          >
            Ana Səhifə
          </Link>
          <Link
            to="/about"
            onClick={toggleMenu}
            className="hover:text-cyan-900 transition"
          >
            Haqqımızda
          </Link>
          <Link
            to="/contact"
            onClick={toggleMenu}
            className="hover:text-cyan-900 transition"
          >
            Əlaqə
          </Link>
          <button
            onClick={() => {
              toggleMenu();
              goToPortal();
            }}
            className="bg-cyan-600 text-white px-5 py-2 rounded-md hover:bg-cyan-700 transition"
          >
            Portala keçid
          </button>
        </div>
      )}
    </nav>
  );
}
