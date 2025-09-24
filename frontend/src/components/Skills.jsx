import React from 'react';
import { Code2, Cloud, Database, Cog, Brain, Globe } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Code2 size={24} />,
      skills: ['Python', 'SQL', 'Bash']
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain size={24} />,
      skills: ['RAG', 'LangChain', 'LlamaIndex', 'Vector Databases', 'Pandas', 'Numpy']
    },
    {
      title: 'Web Frameworks',
      icon: <Globe size={24} />,
      skills: ['FastAPI', 'Django', 'Flask', 'Streamlit']
    },
    {
      title: 'Cloud & DevOps',
      icon: <Cloud size={24} />,
      skills: ['AWS (EC2, S3, Lambda, SQS)', 'Azure', 'Docker', 'Kubernetes']
    },
    {
      title: 'Databases',
      icon: <Database size={24} />,
      skills: ['PostgreSQL', 'DynamoDB', 'MongoDB', 'Redis']
    },
    {
      title: 'Tools',
      icon: <Cog size={24} />,
      skills: ['Git', 'Jenkins', 'Kafka', 'JIRA']
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-black mb-6 tracking-tight">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            Expertise across the full spectrum of modern development technologies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title}
              className="group p-8 bg-gray-50 hover:bg-gray-100 transition-all duration-300 border border-gray-100 hover:border-gray-200"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-light text-black mb-4 tracking-wide">
                {category.title}
              </h3>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skill}
                    className="text-gray-600 font-light text-sm tracking-wide leading-relaxed"
                    style={{ animationDelay: `${(index * 0.1) + (skillIndex * 0.05)}s` }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-24 pt-16 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-light text-black mb-2">15+</div>
              <div className="text-sm text-gray-600 font-light">Technologies Mastered</div>
            </div>
            <div>
              <div className="text-4xl font-light text-black mb-2">5+</div>
              <div className="text-sm text-gray-600 font-light">Cloud Platforms</div>
            </div>
            <div>
              <div className="text-4xl font-light text-black mb-2">10+</div>
              <div className="text-sm text-gray-600 font-light">Frameworks</div>
            </div>
            <div>
              <div className="text-4xl font-light text-black mb-2">100%</div>
              <div className="text-sm text-gray-600 font-light">Commitment</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;