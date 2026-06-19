import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Command } from 'lucide-react';

export const Navbar = ({ onCommandPaletteClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: 'About', target: 'about' },
    { name: 'Skills', target: 'skills' },
    { name: 'Experience', target: 'experience' },
    { name: 'Projects', target: 'featured-projects' },
    { name: 'Learning', target: 'learning' },
    { name: 'Contact', target: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo/Name */}
        <Link
          to="hero"
          spy={true}
          smooth={true}
          offset={-100}
          duration={800}
          className="text-lg font-bold tracking-tight cursor-pointer flex items-center gap-2 group text-white"
        >
          <span className="bg-accent w-2 h-2 rounded-full group-hover:scale-150 transition-all duration-300"></span>
          <span>Sanjay B</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.target}>
                <Link
                  activeClass="text-accent"
                  to={item.target}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={800}
                  className="text-sm text-text-secondary hover:text-white transition-colors duration-300 cursor-pointer font-medium"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Ctrl+K Search button */}
          <button
            onClick={onCommandPaletteClick}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-2 border border-border hover:border-white/20 transition-all text-xs text-text-secondary hover:text-white cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" />
            <span className="font-sans">Search</span>
            <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] font-mono border border-white/5">Ctrl K</kbd>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onCommandPaletteClick}
            className="p-2 rounded-lg bg-surface-2 border border-border text-text-secondary hover:text-white cursor-pointer"
          >
            <Command className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-text-secondary hover:text-white focus:outline-none cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden glass absolute top-[100%] left-0 w-full py-6 border-b border-border shadow-lg flex flex-col gap-4 items-center">
          <ul className="flex flex-col gap-4 text-center w-full">
            {navItems.map((item) => (
              <li key={item.target}>
                <Link
                  to={item.target}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={800}
                  onClick={() => setIsOpen(false)}
                  className="text-base text-text-secondary hover:text-white block py-2 cursor-pointer font-medium"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
