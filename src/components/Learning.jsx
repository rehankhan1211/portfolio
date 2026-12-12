import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BookOpen, Server, Code, Database, Globe, Shield } from 'lucide-react';

const Learning = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const topics = [
    { name: 'JavaScript Fundamentals', icon: <Code size={20} /> },
    { name: 'Node.js & Express.js', icon: <Server size={20} /> },
    { name: 'JWT & Session Authentication', icon: <BookOpen size={20} /> },
    { name: 'Docker & Containerization', icon: <Database size={20} /> },
    { name: 'AWS Deployment', icon: <Globe size={20} /> },
    { name: 'Backend Architecture & REST APIs', icon: <Server size={20} /> },
    { name: 'HIPAA / GDPR Implementation', icon: <Shield size={20} /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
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

  return (
    <section
      id="learning"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white tracking-tight">
            What I'm <span className="text-sky-400">Learning Now</span>
          </h2>
          <p className="text-lg text-sky-400 font-semibold mb-4">
            Working toward becoming a Full-Stack Mobile Developer
          </p>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            I'm expanding beyond Flutter frontend expertise into backend development to independently build and deploy complete full-stack applications.
          </p>
        </motion.div>

        {/* Topics Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {topics.map((topic, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="bg-[#0D1322]/80 backdrop-blur-md border border-slate-800/80 rounded-xl p-6 flex flex-col items-center gap-4 transition-all duration-300 hover:border-sky-500/40"
            >
              <div className="p-3 bg-sky-500/10 border border-sky-500/20 text-sky-400 rounded-xl">
                {topic.icon}
              </div>
              <h3 className="font-semibold text-slate-200 text-center">{topic.name}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Learning;
