import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Badge } from '../ui/Badge';
import { codingProfilesData } from '../../data/codingProfiles';
import { Code2, ExternalLink, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export const CodingProfiles = () => {
  return (
    <section id="coding-profiles" className="py-20 border-t border-border bg-black/50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="06"
          title="Coding Profiles"
          subtitle="My status on competitive programming and algorithm practice sites."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {codingProfilesData.map((profile, index) => {
            const isComingSoon = profile.status === "Coming Soon";
            return (
              <ScrollReveal
                key={profile.platform}
                direction="up"
                delay={index * 0.08}
                className="h-full"
              >
                <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/10 h-full flex flex-col justify-between relative overflow-hidden">
                  
                  {/* Subtle decorative glow for Coming Soon cards */}
                  {isComingSoon && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-xl pointer-events-none"></div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <Code2 className="w-5 h-5 text-accent" />
                        <h3 className="text-sm font-bold text-white tracking-wide">{profile.platform}</h3>
                      </div>
                      
                      {isComingSoon ? (
                        <Badge variant="accent" className="text-[9px] uppercase tracking-wider !px-2">
                          {profile.status}
                        </Badge>
                      ) : (
                        <a
                          href={profile.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-text-secondary hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    {/* Username indicator */}
                    <p className="text-xs text-text-secondary font-mono mb-6 bg-white/5 border border-white/5 py-1 px-2.5 rounded inline-block">
                      @{profile.username}
                    </p>

                    {/* Stats List */}
                    <div className="flex flex-col gap-3 mb-6">
                      <div className="flex items-center justify-between text-xs border-b border-border/30 pb-2">
                        <span className="text-text-secondary/70">Problems Solved</span>
                        <span className="font-mono text-white font-semibold">
                          {profile.problemsSolved !== null ? profile.problemsSolved : "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs border-b border-border/30 pb-2">
                        <span className="text-text-secondary/70">Contest Rating</span>
                        <span className="font-mono text-white font-semibold">
                          {profile.rating !== null ? profile.rating : "—"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Badges and Call to action */}
                  <div>
                    {isComingSoon ? (
                      <div className="flex items-center gap-1.5 text-[10px] text-text-secondary/50 font-mono italic">
                        <Sparkles className="w-3.5 h-3.5 text-accent/50" />
                        <span>Starting DSA practice soon</span>
                      </div>
                    ) : (
                      <a
                        href={profile.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-mono"
                      >
                        <span>View Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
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
export default CodingProfiles;
