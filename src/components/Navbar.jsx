import React, { useState, useEffect } from "react";
import { FaEarthAmericas } from "react-icons/fa6";
import { FaTimes, FaBars  } from "react-icons/fa";


const Navbar = () => {
const [isScrolled, setIsScrolled] = useState(false);
const [isMenuOpen, setIsMenuOpen] = useState(false); 

useEffect(() => {
    const handleScroll = () => {
    if (window.scrollY > 10) {
        setIsScrolled(true);
    } else {
        setIsScrolled(false);
    }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
    window.removeEventListener("scroll", handleScroll);
    };
}, []);

const navClass = isScrolled
    ? "bg-white text-black opacity-90 shadow-md"
    : "bg-white text-black";

const linkClass = isScrolled ? "hover:text-red-500" : "hover:text-orange-500";

const mobileMenuBgClass = isMenuOpen ? "bg-white text-black shadow-md" : "";

return (
    <nav
    className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${navClass} ${mobileMenuBgClass}`}>
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold mr-4 flex gap-2 items-center">
        <FaEarthAmericas />
        <span className="text-orange-500">TravelHub</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center space-x-8 font-semibold">
        <li>
            <a href="/" className={`transition-colors duration-200 ${linkClass}`}>Home</a>
        </li>
        <li>
            <a href="#" className={`transition-colors duration-200 ${linkClass}`}>About</a>
        </li>
        <li>
            <a href="#" className={`transition-colors duration-200 ${linkClass}`}>Destination</a>
        </li>
        <li>
            <a href="#" className={`transition-colors duration-200 ${linkClass}`}>Blog</a>
        </li>
        <li>
            <a href="#" className={`transition-colors duration-200 ${linkClass}`}>Contact</a>
        </li>
        </ul>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-5">
        <button className="text-orange-500 cursor-pointer font-semibold hover:bg-orange-500 hover:text-white p-3 transition-colors rounded">
            Login
        </button>
        <button className="text-white bg-orange-500 p-3 rounded cursor-pointer font-semibold hover:bg-transparent hover:text-orange-500 transition-colors">
            Sign up
        </button>
        </div>
        
        {/* Menu Icon for Mobile */}
        <div className="md:hidden">
        <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-2xl focus:outline-none"
        >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
        </div>
    </div>

      {/* Mobile Menu */}
    <div
    className={`md:hidden absolute top-full left-0 w-full bg-white shadow-md transition-transform duration-300 ease-in-out ${
    isMenuOpen ? "max-h-screen" : "max-h-0"
    } overflow-hidden`}>
        <ul className="flex flex-col items-center space-y-4 py-6 font-semibold text-gray-800">
        <li><a href="/" className="hover:text-orange-500">Home</a></li>
        <li><a href="#" className="hover:text-orange-500">About</a></li>
        <li><a href="#" className="hover:text-orange-500">Destination</a></li>
        <li><a href="#" className="hover:text-orange-500">Blog</a></li>
        <li><a href="#" className="hover:text-orange-500">Contact</a></li>
        </ul>
        <div className="flex flex-col items-center gap-4 border-t border-gray-200 pt-4 pb-6">
        <button className="w-3/4 text-orange-500 cursor-pointer font-semibold border-2 border-orange-500 p-3 rounded">
            Login
        </button>
        <button className="w-3/4 text-white bg-orange-500 p-3 rounded cursor-pointer font-semibold">
            Sign up
        </button>
        </div>
    </div>
    </nav>
);
};

export default Navbar;
