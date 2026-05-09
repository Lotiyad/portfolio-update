import { Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center py-8 px-8 md:px-16 border-t border-white/5 bg-bg-darker mt-auto">
      
      <div className="flex space-x-6 mb-4 md:mb-0 text-text-secondary">
        
        <a
          href="https://github.com/Lotiyad"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>

        <a
          href="https://www.linkedin.com/in/loti-yadeta-404b01288/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          <Linkedin className="w-5 h-5" />
        </a>

      </div>

      <div className="text-sm text-text-secondary">
        © {new Date().getFullYear()} Software Engineer Portfolio. All rights reserved.
      </div>

    </footer>
  );
}