import { Github, Linkedin, Heart, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-dark-200/50 dark:border-dark-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xl font-display font-bold gradient-text">
              Anjaly Prakasan
            </span>
            <p className="text-sm text-dark-500 dark:text-dark-400 flex items-center gap-1">
              Built with <Heart size={14} className="text-rose-500 fill-rose-500 animate-pulse" /> using React & Tailwind CSS
            </p>
            <p className="text-xs text-dark-400 dark:text-dark-500">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/AnjalyPrakasan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 hover:-translate-y-1 transition-all duration-300 group"
            >
              <Github size={18} className="text-dark-500 dark:text-dark-400 group-hover:text-dark-900 dark:group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/anjaly-prakasan-5b3913260/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 hover:-translate-y-1 transition-all duration-300 group"
            >
              <Linkedin size={18} className="text-dark-500 dark:text-dark-400 group-hover:text-[#0A66C2] transition-colors" />
            </a>

            {/* Back to top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-1 transition-all duration-300 ml-2"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
