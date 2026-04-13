import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Calendar, Building2, ChevronRight } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Developer',
    company: 'Appfabs Inc.',
    client: 'LexisNexis (Client)',
    location: 'India',
    period: 'Present',
    type: 'Full-time',
    isCurrent: true,
    description:
      'Working on enterprise-level web applications as a Full Stack Developer, contributing to both frontend and backend development.',
    contributions: [
      'Developing and maintaining React-based frontend components for a large-scale enterprise application',
      'Building and integrating .NET Web APIs for seamless backend communication',
      'Debugging and resolving production issues to ensure platform stability',
      'Implementing performance improvements and optimizing application load times',
      'Collaborating with cross-functional teams following Agile/Scrum methodologies',
      'Working with SQL Server databases for data management and query optimization',
    ],
    tech: ['React', '.NET', 'Web API', 'SQL Server', 'Azure DevOps'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4 inline-block">Career</span>
          <h2 className="section-heading">
            Professional{' '}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subheading">
            My professional journey building enterprise software and delivering
            impactful solutions.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-primary-300 dark:from-primary-600 dark:via-accent-600 dark:to-primary-800 hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative md:pl-24 mb-12 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="hidden md:flex absolute left-8 top-8 -translate-x-1/2 w-5 h-5 items-center justify-center">
                <span className="absolute w-5 h-5 rounded-full bg-primary-500 dark:bg-primary-400 animate-ping opacity-20" />
                <span className="relative w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-4 border-white dark:border-dark-950 shadow-lg shadow-primary-500/30" />
              </div>

              {/* Card */}
              <div className="glass-card overflow-hidden hover:shadow-xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5 transition-all duration-500">
                {/* Card header */}
                <div className="p-8 pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl md:text-2xl font-display font-bold text-dark-800 dark:text-dark-100">
                          {exp.role}
                        </h3>
                        {exp.isCurrent && (
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-200/50 dark:border-emerald-800/50">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-dark-500 dark:text-dark-400">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-primary-600 dark:text-primary-400">
                          <Building2 size={14} />
                          {exp.company}
                        </span>
                        {exp.client && (
                          <span className="inline-flex items-center gap-1.5">
                            <ChevronRight size={12} />
                            {exp.client}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={14} />
                          {exp.period}
                        </span>
                      </div>
                    </div>
                    <span className="badge whitespace-nowrap">{exp.type}</span>
                  </div>

                  <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">
                    {exp.description}
                  </p>
                </div>

                {/* Contributions */}
                <div className="px-8 pb-6">
                  <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-200 mb-4 uppercase tracking-wider">
                    Key Contributions
                  </h4>
                  <ul className="space-y-3">
                    {exp.contributions.map((contribution, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                        className="flex items-start gap-3"
                      >
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex-shrink-0" />
                        <span className="text-sm text-dark-600 dark:text-dark-300 leading-relaxed">
                          {contribution}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack footer */}
                <div className="px-8 py-5 border-t border-dark-100 dark:border-dark-800 bg-dark-50/50 dark:bg-dark-900/30">
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t, i) => (
                      <span key={i} className="badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
