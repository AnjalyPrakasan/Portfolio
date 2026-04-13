import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2, Server, Database, Wrench,
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    gradient: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'HTML5 & CSS3', level: 92 },
      { name: 'TypeScript', level: 70 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    gradient: 'from-emerald-500 to-teal-500',
    skills: [
      { name: '.NET / C#', level: 85 },
      { name: 'Web API', level: 88 },
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 72 },
      { name: 'RESTful APIs', level: 90 },
      { name: 'JWT Auth', level: 82 },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    gradient: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'SQL Server', level: 78 },
      { name: 'Database Design', level: 82 },
    ],
  },
  {
    title: 'Tools & Others',
    icon: Wrench,
    gradient: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Visual Studio', level: 85 },
      { name: 'Postman', level: 88 },
      { name: 'Azure DevOps', level: 70 },
      { name: 'Agile / Scrum', level: 80 },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4 inline-block">Skills</span>
          <h2 className="section-heading">
            Technical{' '}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subheading">
            A comprehensive toolkit spanning frontend, backend, databases, and
            development tools.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={catIndex}
                variants={cardVariants}
                className="glass-card p-8 hover:shadow-xl hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5 transition-all duration-500 group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${category.gradient} shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-dark-800 dark:text-dark-100">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-dark-700 dark:text-dark-200">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-dark-400 dark:text-dark-500">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="relative h-2 bg-dark-100 dark:bg-dark-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1.2,
                            delay: catIndex * 0.15 + skillIndex * 0.08,
                            ease: 'easeOut',
                          }}
                          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${category.gradient}`}
                        />
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1.2,
                            delay: catIndex * 0.15 + skillIndex * 0.08,
                            ease: 'easeOut',
                          }}
                          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${category.gradient} blur-sm opacity-50`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
