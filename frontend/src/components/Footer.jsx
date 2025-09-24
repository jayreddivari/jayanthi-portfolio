import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';
import { contactInfo } from '../mock/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Left Side - Logo and Copyright */}
          <div className="mb-6 md:mb-0">
            <div className="text-2xl font-light tracking-tight mb-2">
              <span className="text-white">JR</span>
            </div>
            <p className="text-gray-400 text-sm font-light">
              © {currentYear} Jayanthi Reddivari. All rights reserved.
            </p>
          </div>

          {/* Center - Navigation Links */}
          <div className="hidden md:flex space-x-8 mb-6 md:mb-0">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-gray-400 hover:text-white transition-colors duration-200 font-light text-sm"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right Side - Social Links */}
          <div className="flex items-center space-x-6">
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <Mail size={20} />
            </a>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <Github size={20} />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm font-light">
            Built with React, Tailwind CSS, and FastAPI • Designed for performance and accessibility
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;