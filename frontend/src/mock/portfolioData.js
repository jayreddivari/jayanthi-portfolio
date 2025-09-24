export const projects = [
  {
    id: 1,
    title: "AI-Powered Knowledge Base",
    description: "Engineered a Retrieval-Augmented Generation (RAG) system to enable natural language queries over a vast internal knowledge base. The system ingests, chunks, and indexes documents into a vector database for semantic search, accessed via a secure Streamlit interface.",
    technologies: ["Python", "LangChain", "Streamlit", "RAG", "Vector Databases"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&auto=format&q=80",
    liveDemo: "#",
    sourceCode: "#",
    featured: true
  },
  {
    id: 2,
    title: "Flight Planning System API",
    description: "Developed REST and GraphQL APIs using FastAPI to generate and manage critical flight plan data for a major airline. The system processes data from various sources and stores metadata in DynamoDB and PostgreSQL, all deployed in a containerized AWS environment.",
    technologies: ["FastAPI", "Python", "GraphQL", "AWS (ECS, Lambda)", "DynamoDB", "Docker"],
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop&auto=format&q=80",
    liveDemo: "#",
    sourceCode: "#",
    featured: true
  },
  {
    id: 3,
    title: "KYC Automation Platform",
    description: "Built REST APIs for a 'Know Your Customer' platform at a leading cryptocurrency exchange. The system integrated third-party services for document verification and securely migrated millions of user documents between S3 regions.",
    technologies: ["Flask", "Python", "AWS S3", "Snowflake", "Redis"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop&auto=format&q=80",
    liveDemo: "#",
    sourceCode: "#",
    featured: true
  }
];

export const experience = [
  {
    id: 1,
    company: "Prudential",
    position: "Python Developer",
    duration: "May 2025 – Present",
    description: "Leading development of AI-powered solutions and enterprise-scale Python applications.",
    current: true
  },
  {
    id: 2,
    company: "SouthWest Airlines",
    position: "Python Developer",
    duration: "Oct 2022 – May 2025",
    description: "Developed critical flight planning APIs and data processing systems using FastAPI and GraphQL.",
    current: false
  },
  {
    id: 3,
    company: "Accolite Digital",
    position: "Python Developer",
    duration: "Jul 2021 – Jan 2023",
    description: "Built scalable web applications and implemented DevOps practices for continuous deployment.",
    current: false
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Technical Lead",
    company: "Prudential",
    content: "Jayanthi's expertise in AI and Python development has been instrumental in our digital transformation. Her RAG implementations have revolutionized how we handle internal knowledge management.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=100&h=100&fit=crop&crop=face&auto=format&q=80"
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Engineering Manager",
    company: "Southwest Airlines",
    content: "The flight planning APIs Jayanthi developed are some of the most robust and reliable systems we've implemented. Her attention to detail and scalability considerations are exceptional.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format&q=80"
  },
  {
    id: 3,
    name: "Lisa Rodriguez",
    position: "Product Manager",
    company: "Accolite Digital",
    content: "Working with Jayanthi was a pleasure. She consistently delivered high-quality code and was always willing to go above and beyond to ensure project success.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format&q=80"
  }
];

export const contactInfo = {
  email: "reddy.jayanthi.jr@gmail.com",
  linkedin: "https://www.linkedin.com/in/jayanthi-reddivari-15739b256/",
  github: "#",
  location: "Available for Remote Work"
};