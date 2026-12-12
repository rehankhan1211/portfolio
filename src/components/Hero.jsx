import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Instagram, Facebook, Mail, X, Download, Sparkles } from 'lucide-react';

const Hero = () => {
  const [showCvModal, setShowCvModal] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent"
    >
      {/* Subtle Flutter Blue Ambient Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[300px] bg-sky-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto z-10 text-center"
      >
        {/* Greeting */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0D1322]/90 border border-slate-800 rounded-full text-sky-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            Welcome to my portfolio
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight flex flex-col items-center gap-4 tracking-tight"
        >
          <span className="text-white">
            I'm <span className="gradient-text">Rehan Khan</span>, a Mobile Application Developer
          </span>
          <span className="inline-block px-4 py-1.5 bg-sky-500/10 border border-sky-500/30 rounded-full text-sky-400 text-base sm:text-lg font-semibold backdrop-blur-sm">
            Flutter Specialist
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Building production-ready mobile applications with offline-first architecture, clean code, and scalable solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 0 28px rgba(56, 189, 248, 0.35)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              const projectsSection = document.querySelector('#projects');
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-8 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-lg shadow-sky-500/20"
          >
            View My Work
            <ArrowRight size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowCvModal(true)}
            className="px-8 py-3.5 bg-[#0D1322] border border-slate-700 hover:border-sky-500/60 text-slate-200 hover:text-sky-400 rounded-lg font-semibold transition-all duration-300 cursor-pointer"
          >
            View CV
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 mb-12"
        >
          {[
            { icon: Github, label: 'GitHub', href: 'https://github.com/rehankhan1211', target: '_blank' },
            { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/rehan-khan-45b54421b', target: '_blank' },
            { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/imrehan02?jplx=MXN1d3Bjbmc0d2Ji&utm_source=qr', target: '_blank' },
            { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/share/1L3oAESWb3/?mibextid=wwXIfr', target: '_blank' },
            { icon: Mail, label: 'Email', href: 'mailto:rehankhan121102@gmail.com', target: '_self' },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target={social.target}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-[#0D1322] border border-slate-800 hover:border-sky-500/50 rounded-lg text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
              title={social.label}
              aria-label={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* Floating Element */}
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="mt-12"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#0D1322]/90 backdrop-blur-md border border-slate-800 rounded-lg">
            <Sparkles size={16} className="text-sky-400" />
            <p className="text-sm text-slate-300">
              <span className="text-sky-400 font-semibold">2 Years</span> of Flutter Development Experience
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-slate-700 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-sky-400 rounded-full mt-2"
          />
        </div>
      </motion.div>

      {/* CV Modal */}
      <AnimatePresence>
        {showCvModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCvModal(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0D1322] border border-slate-800 rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col shadow-2xl overflow-hidden relative"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-end p-4 md:p-6 border-b border-slate-800 bg-[#090E1A]">
                <div className="flex items-center gap-4">
                  <a
                    href="/cv.pdf"
                    download="Rehan_Khan_CV.pdf"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white rounded-lg font-semibold transition-all shadow-lg shadow-sky-500/20 text-sm"
                  >
                    <Download size={18} />
                    <span className="hidden sm:inline">Download CV</span>
                  </a>
                  <button
                    onClick={() => setShowCvModal(false)}
                    className="p-2 hover:bg-slate-800 rounded-xl transition-all"
                  >
                    <X size={24} className="text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 bg-[#070B14] p-2 md:p-4 h-full">
                <div className="w-full h-full rounded-xl overflow-hidden border border-slate-800 bg-[#0D1322] relative">
                  <iframe
                    src={`${process.env.PUBLIC_URL || ''}/cv.pdf#toolbar=0&navpanes=0&scrollbar=0`}
                    className="w-full h-full border-none"
                    title="CV PDF Viewer"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
