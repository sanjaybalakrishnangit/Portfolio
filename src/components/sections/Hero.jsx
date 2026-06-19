import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, FileDown } from 'lucide-react';
import { Github, Linkedin } from '../ui/BrandIcons';
import { Badge } from '../ui/Badge';

export const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const titles = [
    "Software Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Problem Solver"
  ];

  // Profile image fallback state
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const snapshotChips = [
    { label: "🎓 CGPA: 8.32", desc: "B.Tech IT" },
    { label: "💼 Backend Dev Intern", desc: "AdroIT Technologies" },
    { label: "🚀 4+ Projects", desc: "Full Stack & Web" },
    { label: "🏆 Hackathon Participant", desc: "VIT Chennai" },
    { label: "⚡ MERN Stack", desc: "Node, Express, React, Mongo" }
  ];

  const techStack = [
    "JavaScript", "Python", "React", "Node.js", "Express.js", "MongoDB"
  ];

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Sanjay_B_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] opacity-70 z-0"></div>

      {/* Radial glow background blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent/10 rounded-full blur-[80px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Text Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Tagline intro label */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-secondary text-xs font-mono mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Available for Internships & Placement Roles
            </motion.div>

            {/* Main Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-2"
            >
              Sanjay B
            </motion.h1>

            {/* Rotating Title */}
            <div className="h-10 sm:h-12 flex items-center mb-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={titleIndex}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="text-xl sm:text-2xl font-mono text-accent font-semibold tracking-wide"
                >
                  {titles[titleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Subheadline Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary text-base sm:text-lg leading-relaxed max-w-xl mb-8"
            >
              I build scalable web applications, secure backend systems, and user-centric digital solutions. Passionate about software engineering, problem solving, and continuous learning.
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Link
                to="featured-projects"
                spy={true}
                smooth={true}
                offset={-80}
                duration={800}
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-accent text-white font-medium hover:bg-accent-dark transition-all shadow-glow hover:shadow-glow-lg cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={triggerDownload}
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-2 border border-border text-text-secondary hover:text-white font-medium transition-all hover:bg-surface hover:border-white/20 cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <Link
                to="contact"
                spy={true}
                smooth={true}
                offset={-80}
                duration={800}
                className="flex items-center gap-2 px-5 py-3 rounded-lg bg-transparent text-text-secondary hover:text-white font-medium transition-all cursor-pointer"
              >
                <span>Contact Me</span>
              </Link>
            </motion.div>

            {/* Social Icons Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-5 text-text-secondary mb-12"
            >
              <a href="https://github.com/sanjaybalakrishnangit" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/sanjay-b-285879336" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:sanjaybalakrishnan337@gmail.com" className="hover:text-white transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>

          </div>

          {/* Right Column Profile Image */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 75, delay: 0.2 }}
              className="relative w-64 h-64 sm:w-72 sm:h-72"
            >
              {/* Spinning gradient ring wrapper */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent via-purple-500 to-accent animate-[spin_6s_linear_infinite] p-[3px] shadow-glow-lg">
                <div className="w-full h-full rounded-full bg-bg"></div>
              </div>

              {/* Internal Avatar circle */}
              <div className="absolute inset-[6px] rounded-full overflow-hidden bg-surface-2 flex items-center justify-center border border-border group cursor-pointer">
                {!imgError ? (
                  <img
                    src="/profile/profile.jpeg"
                    alt="Sanjay B Profile Photo"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-5xl font-mono font-bold tracking-tight text-accent/80 select-none group-hover:scale-110 transition-transform duration-500">
                    SB
                  </span>
                )}
              </div>
            </motion.div>
          </div>

        </div>

        {/* Horizontal Recruiter Snapshot Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-border pt-8 mt-12 w-full"
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {snapshotChips.map((chip, idx) => (
              <div
                key={idx}
                className="glass-card px-4 py-3 rounded-lg border border-border text-center flex flex-col justify-center items-center hover:border-accent/30 transition-all duration-300"
              >
                <span className="text-sm font-semibold text-white tracking-wide">{chip.label}</span>
                <span className="text-[10px] text-text-secondary/70 mt-1 font-mono uppercase tracking-wider">{chip.desc}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack snapshot strip */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6 text-xs text-text-secondary/70 font-mono">
            <span className="text-white/40 uppercase tracking-widest text-[10px]">Stack Snapshot:</span>
            {techStack.map((tech, idx) => (
              <React.Fragment key={tech}>
                <span className="hover:text-accent transition-colors duration-300 font-medium">{tech}</span>
                {idx < techStack.length - 1 && <span className="text-white/20">&bull;</span>}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
export default Hero;
