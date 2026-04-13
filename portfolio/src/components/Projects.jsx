import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, Layers, Search, ShieldCheck, ShoppingCart } from 'lucide-react';

const projects = [
  {
    title: 'Enterprise Web Application',
    company: 'LexisNexis',
    description:
      'Contributed to a large-scale enterprise web application, implementing search functionality, building reusable UI components, fixing critical production bugs, and driving performance improvements across the platform.',
    tech: ['React', '.NET', 'Web API', 'SQL Server', 'Azure'],
    icon: Search,
    gradient: 'from-blue-600 via-indigo-600 to-violet-600',
    shadowColor: 'shadow-blue-500/20 dark:shadow-blue-500/10',
    features: ['Advanced Search', 'UI Components', 'Bug Fixing', 'Performance Optimization'],
    github: null,
  },
  {
    title: 'CRUD Application',
    company: 'Personal Project',
    description:
      'Built a full-stack CRUD application with JWT-based authentication, comprehensive form validation, seamless API integration, and robust error handling. Implements clean architecture patterns with separation of concerns.',
    tech: ['React', '.NET Web API', 'MySQL', 'JWT', 'REST API'],
    icon: ShieldCheck,
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    shadowColor: 'shadow-emerald-500/20 dark:shadow-emerald-500/10',
    features: ['JWT Auth', 'Form Validation', 'API Integration', 'Error Handling'],
    github: 'https://github.com/AnjalyPrakasan',
  },
  {
    title: 'SkinSense',
    company: 'E-commerce Platform',
    description:
      'Developed a full-featured e-commerce platform for skincare products with product listing, search & filter, shopping cart functionality, and user authentication. Built on the MERN stack for a seamless experience.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    icon: ShoppingCart,
    gradient: 'from-rose-600 via-pink-600 to-fuchsia-600',
    shadowColor: 'shadow-rose-500/20 dark:shadow-rose-500/10',
    features: ['Product Listing', 'Search & Filter', 'Cart System', 'User Auth'],
    github: 'https://github.com/AnjalyPrakasan',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4 inline-block">Portfolio</span>
          <h2 className="section-heading">
            Featured{' '}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subheading">
            A showcase of projects that demonstrate my expertise across the
            full stack.
          </p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-8"
        >
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glass-card overflow-hidden group hover:shadow-2xl ${project.shadowColor} transition-all duration-700`}
              >
                <div className="grid lg:grid-cols-5 gap-0">
                  {/* Left - Visual */}
                  <div className={`lg:col-span-2 p-8 md:p-10 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex flex-col justify-center min-h-[280px]`}>
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                    
                    <div className="relative z-10">
                      <div className="inline-flex p-4 rounded-2xl bg-white/20 backdrop-blur-sm mb-6 group-hover:scale-110 transition-transform duration-500">
                        <Icon size={32} className="text-white" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium text-white/90">
                        {project.company}
                      </span>
                    </div>
                  </div>

                  {/* Right - Content */}
                  <div className="lg:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                    <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6 text-base">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.features.map((feature, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                            bg-dark-50 dark:bg-dark-800/80 text-dark-600 dark:text-dark-300
                            border border-dark-200/50 dark:border-dark-700/50"
                        >
                          <Layers size={12} className="text-primary-500" />
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t, i) => (
                        <span key={i} className="badge">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                            bg-dark-900 dark:bg-white text-white dark:text-dark-900
                            hover:bg-dark-800 dark:hover:bg-dark-100
                            hover:-translate-y-0.5 transition-all duration-300
                            shadow-md shadow-dark-900/20 dark:shadow-white/20"
                        >
                          <Github size={16} />
                          View Code
                        </a>
                      )}
                      {!project.github && (
                        <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                          bg-dark-100 dark:bg-dark-800 text-dark-400 dark:text-dark-500
                          border border-dark-200/50 dark:border-dark-700/50 cursor-not-allowed">
                          <ShieldCheck size={16} />
                          Enterprise (Private)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
