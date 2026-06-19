import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Badge } from '../ui/Badge';
import { learningData } from '../../data/learning';
import { BookOpen, Award, CheckCircle } from 'lucide-react';

export const CurrentlyLearning = () => {
  return (
    <section id="learning" className="py-20 border-t border-border bg-black/30">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="09"
          title="Currently Learning"
          subtitle="My growth plan and focus areas for backend scaling, algorithmic structures, and systems development."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningData.map((item, index) => (
            <ScrollReveal
              key={item.topic}
              direction="up"
              delay={index * 0.08}
              className="h-full"
            >
              <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/10 p-6 h-full flex flex-col justify-between">
                <div>
                  {/* Category and status badge row */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider font-semibold">{item.category}</span>
                    <Badge variant="accent" className="text-[9px] !px-2 uppercase tracking-wide">
                      {item.status}
                    </Badge>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold text-white mb-2.5 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-accent/80 shrink-0" />
                    <span>{item.topic}</span>
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-xs leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between items-center text-[10px] text-text-secondary/60 font-mono mb-1.5">
                    <span>Topic Progress</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="h-1 w-full bg-surface-2 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                </div>

              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CurrentlyLearning;
