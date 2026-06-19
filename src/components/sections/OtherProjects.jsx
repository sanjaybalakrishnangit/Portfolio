import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Badge } from '../ui/Badge';
import { projectsData } from '../../data/projects';
import { ExternalLink, Folder } from 'lucide-react';
import { Github } from '../ui/BrandIcons';


export const OtherProjects = () => {
  const otherProjects = projectsData.filter(p => !p.featured);

  return (
    <section id="other-projects" className="py-20 border-t border-border bg-black/30">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="05"
          title="Other Projects"
          subtitle="Additional utility programs, frontend challenges, and gaming algorithms."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              direction="up"
              delay={index * 0.1}
              className="h-full"
            >
              <GlowCard className="border border-border/60 hover:border-accent/40 bg-surface-2/15 h-full flex flex-col justify-between p-6">
                <div>
                  {/* Card Header Illustration/Links */}
                  <div className="flex items-center justify-between mb-5">
                    <Folder className="w-8 h-8 text-accent/80" />
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-secondary hover:text-white transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-white transition-colors"
                        aria-label="Live Demo link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-2 hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-xs leading-relaxed mb-6 h-12 overflow-hidden text-ellipsis">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((tech, tIdx) => (
                      <Badge key={tIdx} variant="mono" className="text-[10px] !px-2">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-3.5 flex justify-between items-center text-[10px] text-text-secondary/60 font-mono">
                  <span>Utility Build</span>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent hover:underline flex items-center gap-1"
                  >
                    <span>Visit Site</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default OtherProjects;
