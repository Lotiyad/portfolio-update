import { Github } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: 'Job Portal',
      description: 'A web-based job portal that connects job seekers with employers, allowing users to search, apply for jobs, and manage applications while companies can post and manage job listings.',
      tags: ['Express.js', 'React.js', 'MongoDB'],
       deployedLink: 'https://job-portal-zmy5.vercel.app/',
        githubLink: 'https://github.com/Lotiyad/job-portal'
    },
    {
      title: 'Banking Management Sytem',
      description: 'A secure banking management system that allows customers to manage accounts, perform transactions, and view transaction history, while administrators can approve accounts and monitor system activity.',
      tags: ['Java', 'PostgreSql'],
       githubLink: 'https://github.com/Lotiyad/Banking-System'
    },
    {
      title: 'Loan Managemment System',
      description: 'A secure loan management system that allows customers to apply for loans, track repayment schedules, and view loan status, while administrators can review, approve, or reject loan applications.',
      tags: ['Java', 'PostgreSql'],
       githubLink: 'https://github.com/Lotiyad/Loan-Management-System'
    },
    {
      title: 'Namer App',
      description: 'A name generator application that helps users create unique and meaningful names.It is designed for ease of use, providing quick and creative naming suggestions.',
      tags: ['HTML5', 'Dart', 'css', 'Flutter'],
       githubLink: 'https://github.com/Lotiyad/flutter'
    },
    {
      title: 'Calculator',
      description: 'A simple yet powerful calculator application with a clean, intuitive interface. Supports basic arithmetic operations and scientific calculations.',
      tags: ['JavaScript', 'TypeScript', 'HTML', 'CSS'],
       githubLink: 'https://github.com/Lotiyad/calculator'
    },
    {
      title: 'Employee Management System',
      description: 'A comprehensive employee management system designed to streamline HR processes and improve efficiency.',
      tags: ['Java', 'JavaScript', 'PostgreSQL'],
       githubLink: 'https://github.com/Lotiyad/RestAPI'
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
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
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
        A selection of projects highlighting my experience.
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
      
      {/* TITLE + LINKS */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold text-white group-hover:text-brand-blue transition-colors">
          {project.title}
        </h3>

        <div className="flex items-center gap-4">
          {project.deployedLink && (
            <a
              href={project.deployedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 transition"
            >
              Live
            </a>
          )}

          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-white transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>
        </div>
      </div>

      {/* DESCRIPTION */}
      <p className="text-text-secondary leading-relaxed mb-8 flex-1">
        {project.description}
      </p>

      {/* TAGS */}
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
          href="https://github.com/Lotiyad"
          className="px-8 py-3 bg-brand-blue text-white rounded-md font-medium hover:bg-blue-600 transition-colors uppercase tracking-wider text-sm"
        >
          View More On GitHub
        </a>
      </motion.div>
    </motion.div>
  );
}
