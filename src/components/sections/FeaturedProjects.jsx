import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Badge } from '../ui/Badge';
import { projectsData } from '../../data/projects';
import { ExternalLink, Cpu } from 'lucide-react';
import { Github } from '../ui/BrandIcons';


export const FeaturedProjects = () => {
  const featuredProjects = projectsData.filter(p => p.featured);

  return (
    <section id="featured-projects" className="py-20 border-t border-border bg-black/50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="04"
          title="Featured Projects"
          subtitle="Top engineering builds showcasing complete architecture, role access limits, and cloud database integrations."
        />

        <div className="flex flex-col gap-12">
          {featuredProjects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              direction="up"
              delay={index * 0.1}
            >
              <GlowCard className="border border-border/80 hover:border-accent/40 bg-surface-2/20 overflow-hidden !p-0">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  
                  {/* Image Column */}
                  <div className="lg:col-span-5 relative group overflow-hidden border-b lg:border-b-0 lg:border-r border-border h-64 lg:h-auto min-h-[250px]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-60"></div>
                  </div>

                  {/* Details Column */}
                  <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      {/* Section Flag */}
                      <span className="text-[10px] font-mono text-accent uppercase tracking-widest font-semibold">Featured Project</span>
                      
                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-bold text-white mt-1 mb-3 hover:text-accent transition-colors">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-text-secondary text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Prominent feature chips (requested highlight) */}
                      <div className="mb-6">
                        <h4 className="text-[10px] font-mono text-white/50 uppercase tracking-wider mb-2.5">Key Implementation Modules:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.features.map((feature, fIdx) => (
                            <Badge key={fIdx} variant="accent" className="!px-3 !py-1 text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Tech Badges */}
                      <div className="mb-6">
                        <h4 className="text-[10px] font-mono text-white/50 uppercase tracking-wider mb-2">Built With:</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.map((tech, tIdx) => (
                            <Badge key={tIdx} variant="mono">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-4 border-t border-border pt-5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                      
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-accent hover:underline transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Preview</span>
                      </a>
                    </div>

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
export default FeaturedProjects;
