import { Code2, Server } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const languages = [
    'JavaScript (ES6+)', 'TypeScript', 'React / Next.js', 'Node.js',
    'Python', 'Go', 'PostgreSQL', 'GraphQL', 'Tailwind CSS'
  ];

  const tools = [
    'AWS / GCP', 'Docker', 'Kubernetes', 'Terraform',
    'Git / GitHub Actions', 'Redis', 'Jest / Cypress', 'Figma'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col flex-1 px-8 md:px-16 py-16 max-w-7xl mx-auto w-full"
    >
      {/* Top Section: Image + About text */}
      <div className="flex flex-col md:flex-row gap-16 mb-24 items-center md:items-start">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-64 h-64 md:w-96 md:h-96 shrink-0 rounded-full overflow-hidden border-4 border-white/10 relative"
        >
          <div className="absolute inset-0 bg-brand-blue/20"></div>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
            alt="Profile"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex-1"
        >
          <h1 className="text-4xl font-bold text-white mb-6">About Me</h1>
          <div className="w-16 h-1 bg-brand-blue rounded mb-8"></div>
          
          <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
            <p>
              As a seasoned Senior Software Engineer, I have spent over six years architecting high-performance digital solutions, most recently at TechStream Solutions where I led the deployment of microservices serving over a million active users.
            </p>
            <p>
              My professional journey spans from developing specialized web applications at Nexus Digital Agency to optimizing complex backend systems, resulting in significant improvements in API latency and deployment efficiency. Throughout my career, I have combined a deep technical proficiency in React, Node.js, and cloud infrastructure with a passion for mentoring junior talent and collaborating across disciplines to deliver pixel-perfect, scalable experiences that solve real-world problems.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Skills Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="text-3xl font-bold text-white mb-6">Skills & Tools</motion.h2>
        <motion.div variants={itemVariants} className="w-full h-px bg-white/10 mb-12"></motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Languages */}
          <div>
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <Code2 className="text-brand-blue w-6 h-6" />
              <h3 className="text-xl font-bold text-white">Languages & Frameworks</h3>
            </motion.div>
            <motion.div variants={containerVariants} className="flex flex-wrap gap-3">
              {languages.map((skill) => (
                <motion.span
                  variants={itemVariants}
                  key={skill}
                  className="px-4 py-2 bg-card-bg border border-white/5 rounded-md text-sm text-text-secondary hover:text-white hover:border-white/20 transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Tools */}
          <div>
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <Server className="text-brand-blue w-6 h-6" />
              <h3 className="text-xl font-bold text-white">Infrastructure & Tools</h3>
            </motion.div>
            <motion.div variants={containerVariants} className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <motion.span
                  variants={itemVariants}
                  key={tool}
                  className="px-4 py-2 bg-card-bg border border-white/5 rounded-md text-sm text-text-secondary hover:text-white hover:border-white/20 transition-colors"
                >
                  {tool}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
