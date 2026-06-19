import React, { useState } from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { skillsData } from '../../data/skills';
import * as Icons from 'lucide-react';

export const Skills = () => {
  const categories = Object.keys(skillsData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  // Fallback icon resolver
  const getIcon = (iconName) => {
    // Handle specific mappings
    if (iconName === 'CloudContainer') return Icons.Cloud || Icons.Cpu;
    const IconComponent = Icons[iconName];
    return IconComponent || Icons.Code;
  };

  return (
    <section id="skills" className="py-20 border-t border-border bg-black/50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="02"
          title="Skills & Technologies"
          subtitle="My technical stack and core software engineering concepts categorized by domain."
        />

        {/* Tab Buttons selection strip */}
        <ScrollReveal direction="up" className="mb-10 flex flex-wrap gap-2 justify-start md:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase border transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-accent/15 border-accent text-accent shadow-glow'
                  : 'bg-surface-2 border-border text-text-secondary hover:text-white hover:border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </ScrollReveal>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 min-h-[220px]">
          {skillsData[activeCategory].map((skill, index) => {
            const SkillIcon = getIcon(skill.icon);
            return (
              <ScrollReveal
                key={skill.name}
                direction="up"
                delay={index * 0.05}
                className="h-full"
              >
                <GlowCard className="flex flex-col items-start gap-4 p-5 h-full border border-border/60 hover:border-accent/40 bg-surface-2/40 transition-all duration-300">
                  <div
                    className="p-3 rounded-lg flex items-center justify-center text-white"
                    style={{ backgroundColor: `${skill.color}15`, color: skill.color !== '#000000' ? skill.color : '#FFFFFF' }}
                  >
                    <SkillIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-wide">{skill.name}</h4>
                    <p className="text-[10px] text-text-secondary/60 mt-1 font-mono uppercase tracking-widest">{activeCategory}</p>
                  </div>
                </GlowCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Skills;
