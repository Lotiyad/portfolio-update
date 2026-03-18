import { useForm, ValidationError } from '@formspree/react';
import { Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  // Replace 'YOUR_FORM_ID' with your actual Formspree form ID
  const [state, handleSubmit] = useForm('YOUR_FORM_ID');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col flex-1 px-8 md:px-16 py-16 max-w-7xl mx-auto w-full"
    >
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
        {/* Left Column: Text & Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 flex flex-col justify-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            Let's Connect.
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed mb-12">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="mb-12">
            <h3 className="text-sm font-bold tracking-widest text-text-secondary uppercase mb-6">
              Follow Me
            </h3>
            <div className="flex items-center space-x-6">
              <a href="#" className="flex items-center space-x-3 text-white hover:text-brand-blue transition-colors">
                <Github className="w-6 h-6" />
                <span className="font-medium">GitHub</span>
              </a>
              <a href="#" className="flex items-center space-x-3 text-white hover:text-brand-blue transition-colors">
                <Linkedin className="w-6 h-6" />
                <span className="font-medium">LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 text-sm text-text-secondary">
            Based in Seattle, WA. Available for remote work worldwide.
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-1"
        >
          <div className="bg-card-bg p-8 md:p-10 rounded-2xl border border-white/5 shadow-xl">
            {state.succeeded ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <h3 className="text-2xl font-bold text-white mb-4">Message Sent!</h3>
                <p className="text-text-secondary">Thanks for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    required
                    className="w-full bg-bg-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    required
                    className="w-full bg-bg-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-sm mt-1" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    required
                    className="w-full bg-bg-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all resize-none"
                  ></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-sm mt-1" />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={state.submitting}
                  className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  {state.submitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
