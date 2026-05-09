import { Link } from 'react-router-dom';
import { Code2, Database, Cloud } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const staggerContainer: Variants = {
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
      <motion.section
        variants={fadeInUp}
        className="flex-1 flex flex-col justify-center items-center text-center px-4 py-32 bg-bg-dark"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Software Engineer
        </h1>

        <p className="text-xl text-text-secondary max-w-2xl mb-10">
         I specialize in designing RESTful APIs, working with databases, and developing reliable backend systems, as well as building responsive and user-friendly mobile applications.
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

        

        {/* Expertise Heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center flex flex-col items-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Specialized Expertise
          </h2>
          <div className="w-16 h-1 bg-brand-blue rounded"></div>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full"
        >
          {/* Card 1 */}
          <motion.div
            variants={fadeInUp}
            className="bg-card-bg p-8 rounded-xl border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300"
          >
            <Code2 className="w-8 h-8 text-brand-blue mb-6" />
            <h3 className="text-xl font-bold text-white mb-4">
             Backend Architecture
            </h3>
            <p className="text-text-secondary leading-relaxed">
              Designing robust APIs and scalable microservices with Node.js, Express.js, and Springboot.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            variants={fadeInUp}
            className="bg-card-bg p-8 rounded-xl border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300"
          >
            <Database className="w-8 h-8 text-brand-blue mb-6" />
            <h3 className="text-xl font-bold text-white mb-4">
              Mobile development
            </h3>
            <p className="text-text-secondary leading-relaxed">
              Building responsive and user-friendly mobile applications with Flutter.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            variants={fadeInUp}
            className="bg-card-bg p-8 rounded-xl border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300"
          >
            <Cloud className="w-8 h-8 text-brand-blue mb-6" />
            <h3 className="text-xl font-bold text-white mb-4">
              Database
            </h3>
            <p className="text-text-secondary leading-relaxed">
              Optimizing database performance and designing efficient data models with PostgreSQL and MongoDB.
            </p>
          </motion.div>
        </motion.div>
      </section>
    </motion.div>
  );
}