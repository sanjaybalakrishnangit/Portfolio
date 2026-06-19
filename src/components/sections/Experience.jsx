import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { experienceData } from '../../data/experience';
import { Calendar, MapPin, Briefcase, CheckCircle2 } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 border-t border-border bg-black/30">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="03"
          title="Experience"
          subtitle="My professional work history and industrial internships."
        />

        <div className="relative border-l border-border pl-6 md:pl-10 ml-4 md:ml-6 mt-8 flex flex-col gap-12">
          {experienceData.map((exp, index) => (
            <ScrollReveal
              key={index}
              direction="up"
              delay={index * 0.15}
              className="relative"
            >
              {/* Vertical timeline node indicator */}
              <span className="absolute -left-[39px] md:-left-[55px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-accent border-[3px] border-bg text-white shadow-glow">
                <Briefcase className="w-3.5 h-3.5" />
              </span>

              <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/30">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">{exp.role}</h3>
                    <p className="text-sm font-semibold text-accent mt-0.5">{exp.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-text-secondary/70 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-text-secondary text-sm leading-relaxed mb-6 font-medium italic border-l-2 border-border pl-3">
                  {exp.description}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-accent/80 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Experience;
