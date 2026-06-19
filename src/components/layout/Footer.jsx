import React from 'react';
import { Link } from 'react-scroll';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from '../ui/BrandIcons';


export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: 'https://github.com/sanjaybalakrishnangit', label: 'GitHub' },
    { icon: Linkedin, url: 'https://linkedin.com/in/sanjay-b-285879336', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:sanjaybalakrishnan337@gmail.com', label: 'Email' }
  ];

  return (
    <footer className="border-t border-border bg-black/60 backdrop-blur-md py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link
              to="hero"
              spy={true}
              smooth={true}
              offset={-100}
              duration={800}
              className="text-lg font-bold tracking-tight text-white cursor-pointer"
            >
              Sanjay B
            </Link>
            <p className="text-text-secondary text-xs text-center md:text-left">
              Software Developer &bull; Chennai, India
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-text-secondary">
            <Link to="about" spy={true} smooth={true} offset={-80} duration={800} className="hover:text-white cursor-pointer transition-colors">About</Link>
            <Link to="skills" spy={true} smooth={true} offset={-80} duration={800} className="hover:text-white cursor-pointer transition-colors">Skills</Link>
            <Link to="experience" spy={true} smooth={true} offset={-80} duration={800} className="hover:text-white cursor-pointer transition-colors">Experience</Link>
            <Link to="featured-projects" spy={true} smooth={true} offset={-80} duration={800} className="hover:text-white cursor-pointer transition-colors">Projects</Link>
            <Link to="learning" spy={true} smooth={true} offset={-80} duration={800} className="hover:text-white cursor-pointer transition-colors">Learning</Link>
            <Link to="contact" spy={true} smooth={true} offset={-80} duration={800} className="hover:text-white cursor-pointer transition-colors">Contact</Link>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-lg bg-surface-2 border border-border text-text-secondary hover:text-white hover:border-accent/40 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs text-text-secondary/50">
            &copy; {currentYear} Sanjay B. All rights reserved.
          </p>
          <p className="text-[10px] text-text-secondary/40 font-mono">
            Designed & Engineered with React + Tailwind + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
