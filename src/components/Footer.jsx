import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070B14] border-t border-slate-800/80 py-10 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Logo */}
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-sky-400 to-blue-600 rounded-lg flex items-center justify-center font-bold text-sm text-white">
              RK
            </div>
            <span className="text-lg font-bold text-white">Mobile Application Developer</span>
          </div>

          {/* Description */}
          <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
            Building production-ready mobile applications with Flutter. Let's create something amazing together.
          </p>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
            {['Home', 'Projects', 'Skills', 'Experience', 'Education', 'Certifications', 'Learning', 'Contact'].map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                whileHover={{ color: '#38bdf8' }}
                className="text-slate-400 hover:text-sky-400 transition-colors"
              >
                {link}
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent mb-6" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>
              © {currentYear} Rehan Khan. All rights reserved.
            </p>
            <p>
              Built by Rehan Khan
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
