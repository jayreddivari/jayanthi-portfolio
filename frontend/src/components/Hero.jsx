import React from 'react';
import { Button } from './ui/button';
import { Linkedin, Github, ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-black mb-6 tracking-tight leading-[0.9]">
            Jayanthi<br />
            <span className="text-gray-600">Reddivari</span>
          </h1>
          
          {/* Title */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-700 mb-6 tracking-wide">
            Senior Python & AI Developer
          </h2>
          
          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-500 mb-12 font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Building intelligent and scalable back-end solutions
          </p>

          {/* Social Links */}
          <div className="flex items-center justify-center space-x-8 mb-12">
            <a 
              href="https://www.linkedin.com/in/jayanthi-reddivari-15739b256/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors duration-200"
            >
              <Linkedin size={20} />
              <span className="font-light">LinkedIn</span>
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors duration-200"
            >
              <Github size={20} />
              <span className="font-light">GitHub</span>
            </a>
          </div>

          {/* CTA Button */}
          <div className="mb-20">
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-black text-white hover:bg-gray-800 transition-all duration-300 font-light px-8 py-4 text-lg tracking-wide"
            >
              Contact Me
            </Button>
          </div>

          {/* Scroll Indicator */}
          <button 
            onClick={scrollToAbout}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ChevronDown size={32} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Abstract Graphic */}
      <div className="absolute top-1/4 right-10 opacity-5 pointer-events-none hidden lg:block">
        <div className="w-96 h-96 border-2 border-gray-300 rounded-full animate-spin-slow"></div>
      </div>
    </section>
  );
};

export default Hero;