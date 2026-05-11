import { Code2, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import myImage from '../assets/my-image.jpg';
export default function About() {
  const languages = [
    'JavaScript', 'Spring Boot', 'React.js', 'Node.js',
    'Express.js', 'Flutter', 'PostgreSQL', 'MongoDB', 'Tailwind CSS'
  ];

  const tools = [
     'Docker', 'Kubernetes',
    'Git / GitHub Actions', 'Figma'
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
            src={myImage}
            alt="Profile"
            className="w-full h-full object-cover object-[center_15%] grayscale hover:grayscale-0 transition-all duration-500"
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
              I am a backend-focused software developer with a strong interest in building scalable and reliable systems. I specialize in designing RESTful APIs, working with databases, and developing robust server-side applications that power modern software solutions.
            </p>
            <p>
             Alongside backend development, I am also comfortable working on frontend interfaces and mobile applications, allowing me to contribute across the full stack when needed. 
             I am passionate about learning new technologies and continuously improving my skills to stay at the forefront of software development. I thrive in collaborative environments where I can contribute to impactful projects and work with other talented engineers.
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
