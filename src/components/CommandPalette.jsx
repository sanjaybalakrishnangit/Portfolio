import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, FileText, Download, Mail, ArrowRight, CornerDownLeft } from 'lucide-react';
import { Github, Linkedin } from './ui/BrandIcons';

import { scroller } from 'react-scroll';

export const CommandPalette = ({ isOpen, setIsOpen }) => {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const commands = [
    {
      id: 'go-projects',
      title: 'Go to Projects',
      subtitle: 'Scroll to featured developer projects',
      icon: Search,
      action: () => scrollToSection('featured-projects')
    },
    {
      id: 'go-skills',
      title: 'Go to Skills',
      subtitle: 'Scroll to skills & technologies segment',
      icon: Search,
      action: () => scrollToSection('skills')
    },
    {
      id: 'go-resume',
      title: 'Go to Resume',
      subtitle: 'Scroll to embedded resume viewer',
      icon: FileText,
      action: () => scrollToSection('resume')
    },
    {
      id: 'download-resume',
      title: 'Download Resume',
      subtitle: 'Trigger instant PDF download',
      icon: Download,
      action: () => triggerResumeDownload()
    },
    {
      id: 'open-github',
      title: 'Open GitHub',
      subtitle: 'Navigate to @sanjay-b on GitHub',
      icon: Github,
      action: () => window.open('https://github.com/sanjaybalakrishnangit', '_blank')
    },
    {
      id: 'open-linkedin',
      title: 'Open LinkedIn',
      subtitle: 'Navigate to Sanjay B on LinkedIn',
      icon: Linkedin,
      action: () => window.open('https://www.linkedin.com/in/sanjay-b-285879336', '_blank')
    },
    {
      id: 'contact-me',
      title: 'Contact Me',
      subtitle: 'Scroll to direct message contact panel',
      icon: Mail,
      action: () => scrollToSection('contact')
    }
  ];

  const filteredCommands = commands.filter(cmd =>
    cmd.title.toLowerCase().includes(search.toLowerCase()) ||
    cmd.subtitle.toLowerCase().includes(search.toLowerCase())
  );

  const scrollToSection = (id) => {
    setIsOpen(false);
    scroller.scrollTo(id, {
      duration: 800,
      delay: 50,
      smooth: 'easeInOutCubic',
      offset: -80
    });
  };

  const triggerResumeDownload = () => {
    setIsOpen(false);
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Sanjay_B_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        setIsOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, setIsOpen]);

  // Close when clicking outside modal contents
  const handleBackdropClick = (e) => {
    if (containerRef.current && !containerRef.current.contains(e.target)) {
      setIsOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/70 backdrop-blur-sm cursor-pointer"
        >
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg glass rounded-xl overflow-hidden shadow-glow-lg border border-white/10 cursor-default"
          >
            {/* Search Input bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <Search className="w-5 h-5 text-text-secondary" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-white placeholder-text-secondary border-none outline-none focus:ring-0 text-sm font-sans"
              />
              <span className="text-[10px] bg-white/5 border border-white/10 text-text-secondary px-2 py-0.5 rounded font-mono">
                ESC
              </span>
            </div>

            {/* Commands List */}
            <div className="max-h-[300px] overflow-y-auto p-2 scrollbar-none">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-accent/15 border border-accent/20' : 'border border-transparent'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-md ${isSelected ? 'bg-accent/20 text-white' : 'bg-surface-2 text-text-secondary'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-text-secondary'}`}>
                            {cmd.title}
                          </span>
                          <span className="text-[11px] text-text-secondary/70">
                            {cmd.subtitle}
                          </span>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="flex items-center gap-1.5 text-xs text-accent">
                          <span className="text-[10px] font-mono">Enter</span>
                          <CornerDownLeft className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="py-6 text-center text-sm text-text-secondary">
                  No commands found matching "{search}"
                </div>
              )}
            </div>

            {/* Navigation Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-surface-2/45 text-[10px] text-text-secondary/70 font-mono">
              <div className="flex items-center gap-2">
                <span>↑↓ Navigate</span>
                <span>•</span>
                <span>Enter Execute</span>
              </div>
              <div className="flex items-center gap-1">
                <span>Ctrl + K to close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
