import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Trophy, Calendar, MapPin, Award } from 'lucide-react';

export const Achievements = () => {
  const achievementsList = [
    {
      title: "VIT Chennai 24-Hour Hackathon Participant",
      category: "Engineering Competition",
      date: "2024",
      location: "Chennai, India",
      description: "Collaborated in a fast-paced environment to build and pitch a functional prototype within a strict 24-hour limit. Gained experience in rapid prototyping, team communication, and API integration under pressure."
    }
  ];

  return (
    <section id="achievements" className="py-20 border-t border-border bg-black/50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="10"
          title="Achievements"
          subtitle="Competitions, engineering awards, hackathons, and developmental milestones."
        />

        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          {achievementsList.map((item, index) => (
            <ScrollReveal
              key={index}
              direction="up"
              delay={index * 0.1}
            >
              <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/10 p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                  <div className="flex gap-4 items-start">
                    <div className="p-3 rounded-lg bg-accent/10 text-accent shrink-0">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-accent uppercase tracking-wider font-semibold">{item.category}</span>
                      <h3 className="text-base sm:text-lg font-bold text-white mt-1 leading-tight tracking-wide">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col items-center md:items-end gap-3 md:gap-1 text-[10px] text-text-secondary/70 font-mono shrink-0">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                    <span className="hidden md:inline-block text-white/20">&bull;</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="text-text-secondary text-xs sm:text-sm leading-relaxed pl-1">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 mt-6 text-xs text-accent font-semibold font-mono pl-1">
                  <Award className="w-4 h-4" />
                  <span>Validation & Teamwork Under Pressure</span>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Achievements;
