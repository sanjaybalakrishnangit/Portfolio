import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Badge } from '../ui/Badge';
import { certificationsData } from '../../data/certifications';
import { Award, Briefcase, ChevronRight, Compass } from 'lucide-react';

export const Certifications = () => {
  const hasCertifications = certificationsData.length > 0;

  return (
    <section id="certifications" className="py-20 border-t border-border bg-black/50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="08"
          title="Certifications"
          subtitle="Professional credentials and validation maps proving core software capabilities."
        />

        {hasCertifications ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, index) => (
              <ScrollReveal
                key={index}
                direction="up"
                delay={index * 0.08}
              >
                <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/10 p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Award className="w-6 h-6 text-accent" />
                      <span className="text-[10px] text-text-secondary/60 font-mono">{cert.date}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1.5">{cert.title}</h3>
                    <p className="text-xs text-text-secondary mb-4">{cert.issuer}</p>
                  </div>
                  
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-accent hover:underline font-mono"
                  >
                    <span>Verify Credential</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          /* Specialized Empty State for Recruiter review */
          <ScrollReveal direction="up" className="max-w-xl mx-auto">
            <GlowCard className="border border-accent/20 bg-accent/5 p-8 text-center flex flex-col items-center justify-center">
              <Compass className="w-10 h-10 text-accent/80 mb-4 animate-[spin_10s_linear_infinite]" />
              
              <h3 className="text-lg font-bold text-white mb-2">No Certifications Added Yet</h3>
              
              <p className="text-xs text-text-secondary leading-relaxed mb-6 max-w-sm">
                I am prioritizing hands-on execution and practical code integration. Currently, my preparation is focused on structural development domains:
              </p>

              <div className="flex flex-col gap-2.5 items-start text-left bg-black/40 border border-border p-5 rounded-lg w-full max-w-xs font-mono text-xs text-text-secondary">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  <span>Software Development</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  <span>MERN Stack Architectures</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                  <span>DSA & LeetCode problems</span>
                </div>
              </div>

              <span className="text-[10px] text-text-secondary/40 font-mono mt-6">
                Credentials will automatically populate here upon completion.
              </span>
            </GlowCard>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};
export default Certifications;
