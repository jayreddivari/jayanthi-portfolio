import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="w-full max-w-md mx-auto lg:mx-0">
                <div className="aspect-square bg-gray-200 rounded-none overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face&auto=format&q=80" 
                    alt="Jayanthi Reddivari"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-black mb-8 tracking-tight">
              About Me
            </h2>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 text-lg leading-relaxed mb-6 font-light">
                I am a results-oriented Python Developer with over 9 years of comprehensive experience 
                designing and deploying robust applications on AWS and Azure. My expertise lies in 
                building scalable back-end systems using frameworks like FastAPI, Django, and Flask.
              </p>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-6 font-light">
                Recently, I have focused on building AI-powered solutions, with hands-on experience 
                developing Retrieval-Augmented Generation (RAG) pipelines for enterprise applications. 
              </p>
              
              <p className="text-gray-700 text-lg leading-relaxed font-light">
                I am passionate about leveraging technology to solve complex problems and drive 
                business value through innovative software solutions.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-light text-black mb-1">9+</div>
                <div className="text-sm text-gray-600 font-light tracking-wide">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-light text-black mb-1">50+</div>
                <div className="text-sm text-gray-600 font-light tracking-wide">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-light text-black mb-1">3</div>
                <div className="text-sm text-gray-600 font-light tracking-wide">Major Companies</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;