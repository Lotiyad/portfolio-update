import { Link } from 'react-router-dom';
import { Code2, Database, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      className="flex flex-col flex-1"
    >
      {/* Hero Section */}
      <motion.section variants={fadeInUp} className="flex-1 flex flex-col justify-center items-center text-center px-4 py-32 bg-bg-dark">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Building the Future of Web.
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mb-10">
          Expert full-stack software engineer specializing in high-performance web applications and scalable architecture.
        </p>
        <div className="flex gap-4">
          <Link
            to="/projects"
            className="px-6 py-3 bg-brand-blue text-white rounded-md font-medium hover:bg-blue-600 transition-colors"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 bg-transparent border border-white/20 text-white rounded-md font-medium hover:bg-white/5 transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </motion.section>

      {/* Stats & Expertise Section */}
      <section className="bg-bg-darker py-24 px-8 md:px-16 flex flex-col items-center">
        {/* Stats */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row gap-16 md:gap-32 mb-24"
        >
          <motion.div variants={fadeInUp} className="text-center">
            <div className="text-5xl font-bold text-white mb-2">5+</div>
            <div className="text-sm font-bold tracking-widest text-text-secondary uppercase">Years Experience</div>
          </motion.div>
          <motion.div variants={fadeInUp} className="text-center">
            <div className="text-5xl font-bold text-white mb-2">15+</div>
            <div className="text-sm font-bold tracking-widest text-text-secondary uppercase">Open Source Contribs</div>
          </motion.div>
        </motion.div>

        {/* Expertise Heading */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center flex flex-col items-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Specialized Expertise</h2>
          <div className="w-16 h-1 bg-brand-blue rounded"></div>
        </motion.div>

        {/* Expertise Cards */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full"
        >
          {/* Card 1 */}
          <motion.div variants={fadeInUp} className="bg-card-bg p-8 rounded-xl border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300">
            <Code2 className="w-8 h-8 text-brand-blue mb-6" />
            <h3 className="text-xl font-bold text-white mb-4">Frontend Engineering</h3>
            <p className="text-text-secondary leading-relaxed">
              Developing responsive, accessible, and performant user interfaces using React, Vue, and modern CSS frameworks.
            </p>
          </motion.div>
          {/* Card 2 */}
          <motion.div variants={fadeInUp} className="bg-card-bg p-8 rounded-xl border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300">
            <Database className="w-8 h-8 text-brand-blue mb-6" />
            <h3 className="text-xl font-bold text-white mb-4">Backend Architecture</h3>
            <p className="text-text-secondary leading-relaxed">
              Designing robust APIs and scalable microservices with Node.js, Python, and PostgreSQL.
            </p>
          </motion.div>
          {/* Card 3 */}
          <motion.div variants={fadeInUp} className="bg-card-bg p-8 rounded-xl border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300">
            <Cloud className="w-8 h-8 text-brand-blue mb-6" />
            <h3 className="text-xl font-bold text-white mb-4">DevOps & Cloud</h3>
            <p className="text-text-secondary leading-relaxed">
              Streamlining deployments with Docker, Kubernetes, and automated CI/CD pipelines across AWS and GCP.
            </p>
          </motion.div>
        </motion.div>
      </section>
    </motion.div>
  );
}
