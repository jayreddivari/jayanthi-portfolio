import React from 'react';
import { Button } from './ui/button';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { projects } from '../mock/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-black mb-6 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            Showcasing AI-powered solutions and enterprise-scale applications
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-24">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative group">
                  <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
                    <img 
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="bg-white/90 hover:bg-white text-black border-white/20"
                        onClick={() => window.open(project.liveDemo, '_blank')}
                      >
                        <ExternalLink size={16} className="mr-2" />
                        Live Demo
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="bg-white/90 hover:bg-white text-black border-white/20"
                        onClick={() => window.open(project.sourceCode, '_blank')}
                      >
                        <Github size={16} className="mr-2" />
                        Source Code
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="space-y-6">
                  <h3 className="text-3xl md:text-4xl font-light text-black tracking-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-700 text-lg leading-relaxed font-light">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-gray-200 text-gray-700 text-sm font-light tracking-wide"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex space-x-4 pt-4">
                    <Button 
                      variant="outline" 
                      className="border-black text-black hover:bg-black hover:text-white transition-colors duration-200"
                      onClick={() => window.open(project.liveDemo, '_blank')}
                    >
                      <ExternalLink size={16} className="mr-2" />
                      View Live
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="text-gray-600 hover:text-black transition-colors duration-200"
                      onClick={() => window.open(project.sourceCode, '_blank')}
                    >
                      <Github size={16} className="mr-2" />
                      Source Code
                      <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-20 pt-16 border-t border-gray-200">
          <h3 className="text-2xl font-light text-black mb-4">
            Interested in seeing more work?
          </h3>
          <p className="text-gray-600 mb-8 font-light">
            I have additional projects and case studies available upon request.
          </p>
          <Button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-black text-white hover:bg-gray-800 transition-colors duration-200 font-light px-8"
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;