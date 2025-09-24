import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { experience } from '../mock/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-black mb-6 tracking-tight">
            Professional Experience
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            A journey through enterprise-scale development and AI innovation
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-200 hidden md:block"></div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experience.map((job, index) => (
              <div 
                key={job.id}
                className="relative md:pl-20"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-5 h-5 bg-black rounded-full hidden md:block transform -translate-x-1/2">
                  <div className="w-3 h-3 bg-white rounded-full absolute top-1 left-1"></div>
                </div>

                {/* Content */}
                <div className="bg-gray-50 p-8 hover:bg-gray-100 transition-colors duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-light text-black mb-1 tracking-wide">
                        {job.position}
                      </h3>
                      <h4 className="text-xl text-gray-600 font-light">
                        {job.company}
                      </h4>
                    </div>
                    
                    <div className="flex items-center space-x-4 mt-2 md:mt-0">
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar size={16} className="mr-2" />
                        {job.duration}
                      </div>
                      {job.current && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-light tracking-wide">
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed font-light">
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Highlights */}
        <div className="mt-24 pt-16 border-t border-gray-200">
          <h3 className="text-3xl font-light text-black mb-12 text-center tracking-tight">
            Career Highlights
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-light text-black mb-2">9+</div>
              <div className="text-sm text-gray-600 font-light">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-light text-black mb-2">3</div>
              <div className="text-sm text-gray-600 font-light">Major Companies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-light text-black mb-2">50+</div>
              <div className="text-sm text-gray-600 font-light">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-light text-black mb-2">100%</div>
              <div className="text-sm text-gray-600 font-light">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Skills Evolution */}
        <div className="mt-16 bg-gray-50 p-8">
          <h4 className="text-xl font-light text-black mb-6 tracking-wide">
            Technology Evolution
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-light">Traditional Backend Development</span>
              <span className="text-sm text-gray-500">2015-2020</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-light">Cloud & Microservices</span>
              <span className="text-sm text-gray-500">2020-2023</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-light">AI & Machine Learning Integration</span>
              <span className="text-sm text-gray-500">2023-Present</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;