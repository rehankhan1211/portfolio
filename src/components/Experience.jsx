import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Rocket,
  Briefcase,
  Coffee,
  GraduationCap,
  School,
  BookOpen,
  Smartphone,
  Award,
} from 'lucide-react';

const Experience = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      period: 'July 2025 - Current',
      title: 'Associate Software Engineer',
      company: 'Resolute AI Workspace',
      location: 'Bengaluru (Remote)',
      description:
        'Working as a full-time Associate Software Engineer building production-ready enterprise mobile applications with offline-first architecture.',
      projects: [
        {
          name: 'Field Inspection Tablet Application',
          description: 'A field inspection tablet application featuring secure login, role-based access control, offline-first architecture, and data synchronization.',
          technologies: ['Flutter', 'Dart', 'BLoC', 'Hive', 'SQLite', 'SharedPreferences'],
          achievements: [
            'Secure Login & Role-Based Access',
            'Offline Form Filling & Local Caching',
            'Automatic Data Sync with Conflict Handling',
            'Reduced APK size from 80MB to 35MB',
            'Optimized performance eliminating UI lag',
          ],
        },
        {
          name: 'Warehouse Management Mobile Application',
          description: 'A warehouse management mobile application integrating real-time backend services and scanning capabilities.',
          technologies: ['Flutter', 'Dart', 'FastAPI', 'flutter_secure_storage', 'Microsoft Intune MAM', 'Lottie'],
          achievements: [
            'Warehouse Management Workflows',
            'QR Code & Barcode Scanning',
            'Figma-Accurate UI with Lottie Animations',
            'Secure Local Storage & Microsoft Intune MAM App Wrapping for Enterprise Security',
            'Collaborated with backend team on FastAPI integration',
          ],
        },
        {
          name: 'Offline Face-Recognition Attendance Management System',
          description: 'An offline-first mobile attendance application performing on-device face detection and recognition without requiring a backend server.',
          technologies: ['Flutter', 'Dart', 'BLoC', 'MVVM', 'Google ML Kit', 'ONNX Runtime', 'SQLite', 'SharedPreferences'],
          achievements: [
            '100% Offline On-Device Face Detection & Recognition Pipeline',
            'Smart Camera Alignment with Live Preview, Flip/Flashlight & Rescan Flow',
            'Duplicate Face Prevention & One-Attendance-Per-Day Validation',
            'Local Employee Enrollment & Timestamped Attendance Logs in SQLite',
            'Role-Based Admin Dashboard with Local Authentication',
          ],
        },
        {
          name: 'Fruit Bunch Counting Mobile Application',
          description: 'An offline mobile computer-vision application for real-time agricultural fruit bunch detection and automated counting in low-connectivity field environments.',
          technologies: ['Flutter', 'Dart', 'ONNX Runtime', 'Computer Vision', 'Camera', 'SharedPreferences'],
          achievements: [
            '100% Offline On-Device Object Detection & Automated Counting',
            'Live Camera Capture & Gallery Image Import Support',
            'Interactive Confidence & Overlap Threshold Sliders with Re-Detection',
            'Annotated Bounding Box Visuals with Total Count Overlays',
            'Persistent Local Session Management for Remote Field Operations',
          ],
        },
      ],
      icon: Rocket,
    },
    {
      period: 'Nov 2024 - April 2025',
      title: 'Flutter Developer Intern',
      company: 'Destek InfoSolutions Pvt. LTD',
      location: 'Pune (Onsite)',
      description:
        'Worked as the primary Flutter developer on select modules, coordinating with backend developers, QA engineers, and project managers. Developed and deployed multiple Flutter applications with focus on social features, payment integration, and location services.',
      projects: [
        {
          name: 'Social Interaction Application for Hotel Users',
          link: 'https://apps.apple.com/in/app/tsha-connect/id6738424073',
          description: 'A mobile application developed for hotel association members and office bearers featuring social feeds, media playback, and membership management.',
          technologies: ['Flutter', 'Dart', 'GetX'],
          achievements: [
            'Built and deployed social interaction features (posts, likes, comments, shares)',
            'Integrated YouTube player for media content',
            'Implemented membership registration and renewal',
            'Integrated payment gateway using Easebuzz',
            'Firebase Integration, Push Notifications, Crash Analytics',
          ],
        },
        {
          name: 'Sales CRM Application for Salespersons',
          link: 'https://apps.apple.com/in/app/leadzilla/id6744964153',
          description: 'A Sales CRM mobile application for seamless lead tracking and management.',
          technologies: ['Flutter', 'Dart', 'Provider', 'Google Maps API'],
          achievements: [
            'Collaborated with 5 sales representatives to gather feedback and iteratively refine the application',
            'Incorporated 10+ user-requested features and improvements in lead management workflows',
            'Enabled seamless lead tracking and performance analytics (monthly and yearly)',
            'Integrated Google Maps for accurate restaurant location tracking',
            'Firebase Integration, Push Notifications',
          ],
        },
      ],
      icon: Briefcase,
    },
    {
      period: 'Feb 2023 - April 2023',
      title: 'Java Developer Intern',
      company: 'InternPe',
      location: 'Remote',
      description:
        'Gained hands-on experience developing and maintaining scalable Java applications, contributing to RESTful APIs, debugging, code reviews, and SQL-based database design within an Agile team environment.',
      projects: [],
      icon: Coffee,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="experience"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white tracking-tight">
            Experience &amp; <span className="text-sky-400">Journey</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            My professional journey and growth as a Flutter developer
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-8"
        >
          {experiences.map((exp, index) => {
            const ExpIcon = exp.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline Line */}
                {index < experiences.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={inView ? { height: 'calc(100% + 2rem)' } : { height: 0 }}
                    transition={{ duration: 1, delay: 0.2 + index * 0.4 }}
                    className="absolute left-7 top-14 w-0.5 bg-gradient-to-b from-sky-500/60 to-slate-800 origin-top"
                  />
                )}

                {/* Timeline Dot */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute left-0 top-0 w-14 h-14 bg-[#0D1322] border-2 border-sky-500/60 rounded-full flex items-center justify-center text-sky-400 shadow-lg shadow-sky-500/10"
                >
                  <ExpIcon size={22} />
                </motion.div>

                {/* Content */}
                <motion.div
                  whileHover={{ x: 6 }}
                  className="ml-20 sm:ml-24 bg-[#0D1322]/80 backdrop-blur-md border border-slate-800/80 rounded-xl p-6 hover:border-sky-500/40 transition-all duration-300"
                >
                  {/* Header */}
                  <div className="mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
                      <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                      <span className="text-xs px-3 py-1 bg-sky-500/10 border border-sky-500/20 rounded-full text-sky-400 font-semibold w-fit">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sky-400 font-semibold">{exp.company}</p>
                    {exp.location && <p className="text-slate-500 text-sm">{exp.location}</p>}
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 mb-5 leading-relaxed">{exp.description}</p>

                  {/* Projects */}
                  {exp.projects && exp.projects.length > 0 && (
                    <div className="space-y-4">
                      {exp.projects.map((project, projIdx) => (
                        <div key={projIdx} className="bg-[#070B14]/80 rounded-lg p-4 border border-slate-800/90">
                          {/* Project Name */}
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <h4 className="font-semibold text-white">{project.name}</h4>
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sky-400 hover:text-sky-300 text-xs font-semibold shrink-0"
                              >
                                View App →
                              </a>
                            )}
                          </div>

                          {/* Project Description */}
                          <p className="text-slate-400 text-sm mb-3">{project.description}</p>

                          {/* Technologies */}
                          {project.technologies && (
                            <div className="flex flex-wrap gap-2 mb-3">
                              {project.technologies.map((tech, techIdx) => (
                                <span
                                  key={techIdx}
                                  className="px-2.5 py-0.5 bg-[#0D1322] text-slate-300 text-xs rounded-full border border-slate-800"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Achievements */}
                          {project.achievements && (
                            <div className="space-y-1.5">
                              {project.achievements.map((achievement, achIdx) => (
                                <motion.div
                                  key={achIdx}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                                  transition={{ duration: 0.4, delay: 0.2 + achIdx * 0.05 }}
                                  className="flex items-start gap-2"
                                >
                                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full flex-shrink-0 mt-1.5" />
                                  <span className="text-slate-300 text-xs">{achievement}</span>
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Education */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-[#0D1322]/80 border border-slate-800/80 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-white">Education</h3>
          <div className="space-y-4">
            {[
              {
                degree: 'Bachelor of Engineering — Computer Engineering',
                institution: 'Sinhgad Academy of Engineering, Pune',
                period: 'Jul 2020 – May 2024',
                icon: GraduationCap,
              },
              {
                degree: 'Class XII',
                institution: 'Dinanth Junior College, Nagpur',
                period: 'Jun 2019 – Mar 2020',
                icon: School,
              },
              {
                degree: 'Class X',
                institution: 'Jyotrigamaya English School, Pusad',
                period: 'Mar 2017 – Apr 2018',
                icon: BookOpen,
              },
            ].map((edu, idx) => {
              const EduIcon = edu.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                  className="flex flex-col md:flex-row md:justify-between md:items-center p-4 bg-[#070B14]/80 rounded-lg border border-slate-800 hover:border-sky-500/40 transition-all gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-sky-500/10 border border-sky-500/20 rounded-lg text-sky-400 flex-shrink-0">
                      <EduIcon size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{edu.degree}</h4>
                      <p className="text-sm text-sky-400">{edu.institution}</p>
                    </div>
                  </div>
                  <div className="text-slate-400 font-medium md:text-right whitespace-nowrap text-sm">
                    {edu.period}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          id="certifications"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 bg-[#0D1322]/80 border border-slate-800/80 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-white">Certifications</h3>
          <div className="space-y-4">
            {[
              {
                title: 'Mobile App Development with Flutter and Dart (iOS and Android)',
                issuer: 'Udemy',
                icon: Smartphone,
              },
              {
                title: 'Introduction to Core Java and CPP',
                issuer: 'Orange I-Tech Pvt. Ltd.',
                icon: Award,
              },
            ].map((cert, idx) => {
              const CertIcon = cert.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-[#070B14]/80 rounded-lg border border-slate-800 hover:border-sky-500/40 transition-all"
                >
                  <div className="p-2.5 bg-sky-500/10 border border-sky-500/20 rounded-lg text-sky-400 flex-shrink-0">
                    <CertIcon size={20} />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-semibold text-white mb-1">{cert.title}</h4>
                    <p className="text-sm text-sky-400">{cert.issuer}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
