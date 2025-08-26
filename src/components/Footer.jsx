import React from 'react';
import { FaEarthAmericas } from 'react-icons/fa6';
import { IoLogoFacebook, IoLogoInstagram, IoLogoTwitter, IoPaperPlaneOutline } from 'react-icons/io5';

// Data structure for the link columns
const footerLinks = [
{
    title: 'Company',
    links: ['About', 'Careers', 'Gallery'],
},
{
    title: 'Contact',
    links: ['Help/FAQ', 'Press', 'Affiliates'],
}, 
{
    title: 'More',
    links: ['Press Centre', 'Our Blog', 'Privacy & Policy', 'Terms & Conditions'],
},
];

const FooterColumn = ({ title, links }) => (
<div className="space-y-4">
    <h4 className="text-gray-900 font-bold text-lg mb-4">{title}</h4>
    <ul className="space-y-3">
    {links.map((link, index) => (
        <li key={index}>
        <a
            href={`#${link.toLowerCase().replace(/ /g, '-')}`}
            className="text-gray-600 hover:text-orange-500 transition-colors text-base"
        >
            {link}
        </a>
        </li>
    ))}
    </ul>
</div>
);

const Footer = () => {
return (
    <footer className="bg-gray-50 py-16">
    <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8 lg:gap-16 pb-12">

       {/* Column 1 */}
        <div className="space-y-4 max-w-sm">
            <div className="flex items-center text-xl font-bold text-gray-900">
            <a href="/" className="text-2xl font-bold mr-4 flex gap-2 items-center">
                    <FaEarthAmericas />
                    <span className="text-orange-500">TravelHub</span>
                    </a>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
            Book your trip in minute, get full control for much longer.
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
            <a 
                href="#" 
                className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-black hover:bg-orange-600 transition-colors"
                aria-label="Facebook">
                <IoLogoFacebook className="text-base" />
            </a>
            <a 
                href="#" 
                className="w-8 h-8 rounded-full  bg-white flex items-center justify-center text-black hover:bg-orange-600 transition-colors shadow-md"
                aria-label="Instagram">
                <IoLogoInstagram className="text-base" />
            </a>
            <a 
                href="#" 
                className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-black hover:bg-orange-600 transition-colors"
                aria-label="Twitter">
                <IoLogoTwitter className="text-base" />
            </a>
            </div>
        </div>

        {footerLinks.map((column, index) => (
            <FooterColumn 
            key={index} 
            title={column.title} 
            links={column.links} 
            />
        ))}
        
        </div>
        
        {/* Copyright  */}
        <div className="border-t border-gray-200 pt-6 mt-4">
        <div className="justify-center text-center items-center text-sm text-gray-500">
            <p className="mb-2 md:mb-0">
            Copyright &copy; 2025, TravelHub . All rights reserved.
            </p>
        </div>
        </div>
    </div>
    </footer>
);
};

export default Footer;