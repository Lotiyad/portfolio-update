import { Github } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce API',
      description: 'A high-performance RESTful API built with Node.js and PostgreSQL. Features include JWT authentication, payment integration, and automated inventory management.',
      tags: ['Node.js', 'PostgreSQL', 'Redis'],
    },
    {
      title: 'Task Management Tool',
      description: 'A collaborative task management application with real-time updates using WebSockets. Built with React and Firebase for seamless synchronization.',
      tags: ['React', 'Firebase', 'Tailwind'],
    },
    {
      title: 'Weather Dashboard',
      description: 'A clean, intuitive weather forecasting application using the OpenWeather API. Features geolocation and dynamic background changes based on conditions.',
      tags: ['JavaScript', 'API Integration', 'Chart.js'],
    },
    {
      title: 'Portfolio Website',
      description: 'A minimalist, dark-themed portfolio website designed to showcase projects and professional experience. Optimized for performance and accessibility.',
      tags: ['HTML5', 'Tailwind CSS', 'SEO'],
    },
    {
      title: 'AI Content Generator',
      description: 'Leveraging OpenAI\'s GPT-4 to generate SEO-optimized blog posts and marketing copy. Built with Python and FastAPI for high-throughput processing.',
      tags: ['Python', 'FastAPI', 'LLM'],
    },
    {
      title: 'Docker Management Dashboard',
      description: 'A container monitoring tool that provides real-time resource usage statistics and container lifecycle management via a clean web interface.',
      tags: ['Go', 'Docker API', 'Vue.js'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col flex-1 px-8 md:px-16 py-16 max-w-7xl mx-auto w-full"
    >
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl font-bold text-white mb-6"
      >
        My Projects
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg text-text-secondary max-w-3xl mb-16 leading-relaxed"
      >
        A selection of my recent work, ranging from full-stack applications to
        specialized tools and open-source contributions.
      </motion.p>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
      >
        {projects.map((project) => (
          <motion.div
            variants={itemVariants}
            key={project.title}
            className="bg-card-bg p-8 rounded-xl border border-white/5 flex flex-col hover:border-white/20 transition-all duration-300 group hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-bold text-white group-hover:text-brand-blue transition-colors">
                {project.title}
              </h3>
              <a href="#" className="text-text-secondary hover:text-white transition-colors">
                <Github className="w-6 h-6" />
              </a>
            </div>
            <p className="text-text-secondary leading-relaxed mb-8 flex-1">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="flex justify-center"
      >
        <a
          href="#"
          className="px-8 py-3 bg-brand-blue text-white rounded-md font-medium hover:bg-blue-600 transition-colors uppercase tracking-wider text-sm"
        >
          View More On GitHub
        </a>
      </motion.div>
    </motion.div>
  );
}
