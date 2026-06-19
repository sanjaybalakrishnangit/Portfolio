import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { githubData } from '../../data/github';
import { GitBranch, GitCommit, Star, Code, Terminal } from 'lucide-react';
import { Github } from '../ui/BrandIcons';


export const GitHubActivity = () => {
  const statsList = [
    { label: "Repositories", value: githubData.stats.repos, icon: GitBranch },
    { label: "Total Commits", value: githubData.stats.commits, icon: GitCommit },
    { label: "Stars Earned", value: githubData.stats.stars, icon: Star },
    { label: "Yearly Contributions", value: githubData.stats.contributions, icon: Code }
  ];

  return (
    <section id="github-activity" className="py-20 border-t border-border bg-black/30">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="07"
          title="GitHub Activity"
          subtitle="Open source repositories, code modifications, and language distribution breakdown."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block - Stats Cards */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-4">
            {statsList.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <ScrollReveal
                  key={stat.label}
                  direction="up"
                  delay={index * 0.05}
                >
                  <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/10 p-5 flex flex-col justify-between h-32">
                    <div className="flex items-center justify-between text-text-secondary/70">
                      <span className="text-xs font-mono uppercase tracking-wider">{stat.label}</span>
                      <Icon className="w-4 h-4 text-accent/60" />
                    </div>
                    <div className="flex items-baseline gap-1.5 mt-2">
                      <span className="text-3xl font-bold text-white font-mono">
                        {stat.value !== null ? stat.value : "—"}
                      </span>
                      {stat.value === null && (
                        <span className="text-[10px] text-text-secondary/40 font-mono">(API Ready)</span>
                      )}
                    </div>
                  </GlowCard>
                </ScrollReveal>
              );
            })}

            {/* Simulated Contribution Graph placeholder */}
            <ScrollReveal direction="up" delay={0.2} className="col-span-2">
              <GlowCard className="border border-border bg-surface-2/5 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-text-secondary" />
                    <span className="text-xs font-semibold text-white tracking-wide">Contribution Grid</span>
                  </div>
                  <span className="text-[10px] text-text-secondary/40 font-mono">Status: Awaiting connection</span>
                </div>

                {/* Grid representation */}
                <div className="flex flex-col gap-1.5 opacity-30 select-none pointer-events-none">
                  {[...Array(4)].map((_, rIdx) => (
                    <div key={rIdx} className="flex gap-1.5 justify-between">
                      {[...Array(24)].map((_, cIdx) => {
                        // Generate mock green/dark levels
                        const level = (rIdx + cIdx) % 5;
                        const colors = ["bg-surface-2", "bg-emerald-950", "bg-emerald-800", "bg-emerald-600", "bg-emerald-500"];
                        return (
                          <div
                            key={cIdx}
                            className={`w-3.5 h-3.5 rounded-[2px] ${colors[level]} border border-white/5`}
                          ></div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-4 text-[9px] text-text-secondary/50 font-mono">
                  <span>Less contributions</span>
                  <span>More contributions</span>
                </div>
              </GlowCard>
            </ScrollReveal>

          </div>

          {/* Right Block - Language Distribution */}
          <div className="lg:col-span-4 flex">
            <ScrollReveal direction="right" delay={0.15} className="w-full h-full">
              <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/10 p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Terminal className="w-4 h-4 text-accent" />
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Top Languages</h3>
                  </div>

                  <div className="flex flex-col gap-5">
                    {githubData.topLanguages.map((lang) => (
                      <div key={lang.name}>
                        <div className="flex justify-between text-xs mb-1.5 font-mono">
                          <span className="text-white font-medium">{lang.name}</span>
                          <span className="text-text-secondary/70">{lang.percentage}%</span>
                        </div>
                        {/* Progress line */}
                        <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-border/30 text-[10px] text-text-secondary/60 font-mono leading-relaxed">
                  Dynamic analysis ready. Replace the username parameter in 
                  <code className="text-accent bg-white/5 px-1 rounded ml-1 font-mono">github.js</code> to link profiles.
                </div>
              </GlowCard>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
export default GitHubActivity;
