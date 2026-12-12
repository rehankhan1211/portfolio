import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Smartphone,
  Sliders,
  Layers,
  Network,
  Server,
  Code2,
  Database,
  Wrench,
  Rocket,
  Cpu,
  ShieldCheck,
  Bot,
} from 'lucide-react';

const Skills = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      category: 'Mobile Development',
      skills: ['Flutter', 'Dart', 'Android', 'iOS', 'Cross-platform Mobile Development', 'Mobile UI/UX', 'Custom Widgets'],
      icon: Smartphone,
    },
    {
      category: 'Native Platform Configuration',
      skills: ['Android Gradle', 'compile/min SDK', 'Package Configuration', 'AndroidManifest.xml', 'Android Permissions', 'Java Source Configuration', 'iOS Runner', 'Info.plist', 'Android Signing', 'iOS Provisioning Profiles'],
      icon: Sliders,
    },
    {
      category: 'State Management Tools',
      skills: ['BLoC Pattern (Primary)', 'Redux', 'Provider', 'Riverpod', 'GetX'],
      icon: Layers,
    },
    {
      category: 'Architectures',
      skills: ['Clean Architecture', 'MVVM', 'MVC', 'MVP', 'Dependency Injection', 'Design Patterns'],
      icon: Network,
    },
    {
      category: 'Backend & APIs',
      skills: ['FastAPI', 'Supabase', 'Node.js (In Progress — Beginner to Advance course, Udemy)', 'Express.js (In Progress)', 'REST API Integration', 'Dio', 'JSON Parsing', 'API Authentication', 'Error Handling', 'WebSockets', 'FCM Push Notifications', 'Firebase Analytics', 'Easebuzz', 'Payment Gateway Integration', 'Google Maps Integration', 'JSON File Handling'],
      icon: Server,
    },
    {
      category: 'Programming & Testing',
      skills: ['Java (Core)', 'Unit Tests', 'Widget & Integration Testing', 'Debugging', 'Root-Cause Analysis', 'Flutter DevTools', 'Performance Optimization', 'Navigation & Routing', 'Third-party Packages'],
      icon: Code2,
    },
    {
      category: 'Database & Storage',
      skills: ['MySQL', 'Hive', 'SQLite', 'Cloud Firestore', 'Offline-first', 'Data Synchronization', 'Shared Preferences', 'Local Storage'],
      icon: Database,
    },
    {
      category: 'Tools & Platforms',
      skills: ['Xcode', 'Firebase', 'Android Studio', 'VS Code', 'Git & GitHub', 'Postman'],
      icon: Wrench,
    },
    {
      category: 'Deployment & Release',
      skills: ['Google Play Store Release', 'Apple App Store Connect', 'GitHub Actions', 'Fastlane', 'CI/CD', 'Production Builds', 'Publishing Production Apps'],
      icon: Rocket,
    },
    {
      category: 'Core CS & Fundamentals',
      skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'SOLID Principles', 'System Design Fundamentals'],
      icon: Cpu,
    },
    {
      category: 'Security & Auth',
      skills: ['Token Handling', 'Session Persistence', 'Firebase Auth', 'flutter_secure_storage', 'Role-Based Access Control', 'Microsoft Intune MAM'],
      icon: ShieldCheck,
    },
    {
      category: 'AI Tools',
      skills: ['Claude', 'Cursor', 'Antigravity (AI-assisted Development)'],
      icon: Bot,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  };

  const SkillTag = ({ name }) => (
    <motion.span
      variants={tagVariants}
      whileHover={{ scale: 1.04 }}
      className="inline-block px-3 py-1.5 bg-[#070B14] border border-slate-800 rounded-full text-xs sm:text-sm font-medium text-slate-300 hover:border-sky-500/50 hover:text-sky-300 transition-all cursor-default"
    >
      {name}
    </motion.span>
  );

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white tracking-tight">
            Technical <span className="text-sky-400">Skills</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and engineering stack
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group relative bg-[#0D1322]/80 backdrop-blur-md border border-slate-800/80 rounded-xl p-6 hover:border-sky-500/40 transition-all duration-300"
              >
                {/* Content */}
                <div className="relative">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 bg-sky-500/10 border border-sky-500/20 rounded-lg text-sky-400">
                      <IconComponent size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                      {category.category}
                    </h3>
                  </div>

                  {/* Skills */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0 },
                      visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } }
                    }}
                    className="flex flex-wrap gap-2"
                  >
                    {category.skills.map((skill) => (
                      <SkillTag key={skill} name={skill} />
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
