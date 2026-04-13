import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Code2, Zap, Server } from 'lucide-react';

const highlights = [
  {
    icon: Briefcase,
    title: 'Enterprise Experience',
    description: 'Worked on large-scale enterprise applications at LexisNexis, handling complex business logic and production-critical systems.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Code2,
    title: 'Full Stack Proficiency',
    description: 'Skilled in building complete applications from polished React frontends to robust .NET backend APIs with database integrations.',
    color: 'from-primary-500 to-accent-500',
  },
  {
    icon: Zap,
    title: 'Performance Focused',
    description: 'Experienced in debugging production issues, optimizing performance bottlenecks, and improving application reliability.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Server,
    title: 'API Architecture',
    description: 'Proficient in designing and integrating RESTful Web APIs with authentication, validation, and proper error handling patterns.',
    color: 'from-emerald-500 to-teal-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4 inline-block">About Me</span>
          <h2 className="section-heading">
            Crafting Digital{' '}
            <span className="gradient-text">Experiences</span>
          </h2>
          <p className="section-subheading">
            A passionate full stack developer with a keen eye for detail and a
            drive for building impactful solutions.
          </p>
        </motion.div>

        {/* About Content */}
        <div className="grid lg:grid-cols-5 gap-12 items-start mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3 space-y-6"
          >
            <div className="glass-card p-8">
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed text-lg">
                I'm a Full Stack Developer with <span className="font-semibold text-primary-600 dark:text-primary-400">1.5+ years</span> of
                professional experience, currently contributing to enterprise-level projects. My journey in software
                development has been driven by a passion for creating efficient, scalable, and user-friendly applications.
              </p>
              <br />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed text-lg">
                At <span className="font-semibold text-dark-800 dark:text-dark-100">LexisNexis</span> (through Appfabs Inc.),
                I've had the opportunity to work on enterprise web applications, where I've strengthened my skills in
                <span className="font-medium text-dark-700 dark:text-dark-200"> debugging production issues</span>,
                implementing <span className="font-medium text-dark-700 dark:text-dark-200">performance improvements</span>,
                and handling complex <span className="font-medium text-dark-700 dark:text-dark-200">API integrations</span>.
              </p>
              <br />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed text-lg">
                I specialize in building modern, responsive UIs with <span className="font-semibold text-dark-800 dark:text-dark-100">React</span> and
                powerful backend services with <span className="font-semibold text-dark-800 dark:text-dark-100">.NET Web API</span>,
                backed by both SQL and NoSQL databases. I believe in writing clean, maintainable code that solves real problems.
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass-card p-6 text-center group hover:-translate-y-1 transition-all duration-500">
              <div className="text-4xl font-display font-bold gradient-text mb-1">1.5+</div>
              <div className="text-sm font-medium text-dark-500 dark:text-dark-400">Years of Experience</div>
            </div>
            <div className="glass-card p-6 text-center group hover:-translate-y-1 transition-all duration-500">
              <div className="text-4xl font-display font-bold gradient-text mb-1">3+</div>
              <div className="text-sm font-medium text-dark-500 dark:text-dark-400">Projects Completed</div>
            </div>
            <div className="glass-card p-6 text-center group hover:-translate-y-1 transition-all duration-500">
              <div className="text-4xl font-display font-bold gradient-text mb-1">5+</div>
              <div className="text-sm font-medium text-dark-500 dark:text-dark-400">Technologies Mastered</div>
            </div>
            <div className="glass-card p-6 text-center group hover:-translate-y-1 transition-all duration-500">
              <div className="text-4xl font-display font-bold gradient-text mb-1">∞</div>
              <div className="text-sm font-medium text-dark-500 dark:text-dark-400">Lines of Code Written</div>
            </div>
          </motion.div>
        </div>

        {/* Highlight Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-6 group hover:-translate-y-2 hover:shadow-xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5 transition-all duration-500"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${item.color} mb-4 shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-display font-semibold text-dark-800 dark:text-dark-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-dark-500 dark:text-dark-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
