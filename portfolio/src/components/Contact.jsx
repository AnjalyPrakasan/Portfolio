import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Github, Linkedin, Send, ArrowUpRight, MapPin } from 'lucide-react';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'anjalyprakasan001@gmail.com',
    href: 'mailto:anjalyprakasan001@gmail.com',
    color: 'from-rose-500 to-pink-500',
    hoverColor: 'hover:shadow-rose-500/20 dark:hover:shadow-rose-500/10',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'AnjalyPrakasan',
    href: 'https://github.com/AnjalyPrakasan',
    color: 'from-gray-700 to-gray-900 dark:from-gray-300 dark:to-gray-100',
    hoverColor: 'hover:shadow-gray-500/20 dark:hover:shadow-gray-500/10',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Anjaly Prakasan',
    href: 'https://www.linkedin.com/in/anjaly-prakasan-5b3913260/',
    color: 'from-blue-600 to-blue-700',
    hoverColor: 'hover:shadow-blue-500/20 dark:hover:shadow-blue-500/10',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge mb-4 inline-block">Contact</span>
          <h2 className="section-heading">
            Let's Work{' '}
            <span className="gradient-text">Together</span>
          </h2>
          <p className="section-subheading">
            Have a project in mind or want to discuss opportunities? I'd love to
            hear from you.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/20">
                  <Send size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-dark-800 dark:text-dark-100">
                    Get in Touch
                  </h3>
                  <p className="text-sm text-dark-500 dark:text-dark-400">
                    I'm always open to new opportunities
                  </p>
                </div>
              </div>

              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">
                Whether you're looking for a dedicated developer to join your team,
                need help building a web application, or just want to connect — feel
                free to reach out. I'm always excited to discuss new projects and ideas.
              </p>

              <div className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-400">
                <MapPin size={16} className="text-primary-500" />
                <span>India • Open to Remote</span>
              </div>
            </div>

            {/* Availability card */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-dark-700 dark:text-dark-200">
                    Currently Available
                  </p>
                  <p className="text-xs text-dark-500 dark:text-dark-400">
                    Open for full-time roles and freelance projects
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-4"
          >
            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                  className={`glass-card p-6 flex items-center gap-5 group hover:-translate-y-1 hover:shadow-xl ${link.hoverColor} transition-all duration-500 cursor-pointer`}
                >
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${link.color} shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark-500 dark:text-dark-400 mb-0.5">
                      {link.label}
                    </p>
                    <p className="text-base font-semibold text-dark-800 dark:text-dark-100 truncate">
                      {link.value}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-dark-300 dark:text-dark-600 group-hover:text-primary-500 dark:group-hover:text-primary-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0"
                  />
                </motion.a>
              );
            })}

            {/* Quick CTA */}
            <motion.a
              href="mailto:anjalyprakasan001@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="btn-primary w-full justify-center mt-6 text-center group"
            >

            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
