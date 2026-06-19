import React, { useState } from 'react';
import SEO from './components/SEO';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import FeaturedProjects from './components/sections/FeaturedProjects';
import OtherProjects from './components/sections/OtherProjects';
import CodingProfiles from './components/sections/CodingProfiles';
import GitHubActivity from './components/sections/GitHubActivity';
import Certifications from './components/sections/Certifications';
import CurrentlyLearning from './components/sections/CurrentlyLearning';
import Achievements from './components/sections/Achievements';
import Resume from './components/sections/Resume';
import Contact from './components/sections/Contact';
import { CommandPalette } from './components/CommandPalette';
import { useCommandPalette } from './hooks/useCommandPalette';

function App() {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Bind global keyboard listeners (Ctrl+K)
  useCommandPalette(setIsPaletteOpen);

  return (
    <>
      {/* SEO Metadata management */}
      <SEO />

      {/* Global Command Search Palette */}
      <CommandPalette isOpen={isPaletteOpen} setIsOpen={setIsPaletteOpen} />

      {/* Main Layout Wrap */}
      <div className="relative min-h-screen bg-bg text-text-primary selection:bg-accent/30 selection:text-white">
        
        {/* Sticky Glass Navbar */}
        <Navbar onCommandPaletteClick={() => setIsPaletteOpen(true)} />

        {/* Portfolio Sections */}
        <main>
          {/* Hero segment (contains snapshots) */}
          <Hero />

          {/* About */}
          <About />

          {/* Skills */}
          <Skills />

          {/* Work Experience */}
          <Experience />

          {/* Featured Works */}
          <FeaturedProjects />

          {/* Supplementary Works */}
          <OtherProjects />

          {/* Algorithmic Coding Platforms */}
          <CodingProfiles />

          {/* GitHub Repos & Stats */}
          <GitHubActivity />

          {/* Credentials and Certs */}
          <Certifications />

          {/* Active Learning Domains */}
          <CurrentlyLearning />

          {/* Competitive Accomplishments */}
          <Achievements />

          {/* Embedded CV / Downloads */}
          <Resume />

          {/* Form Message Inbox */}
          <Contact />
        </main>

        {/* Footer info */}
        <Footer />
        
      </div>
    </>
  );
}

export default App;
