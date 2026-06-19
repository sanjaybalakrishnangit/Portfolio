import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { Calendar, GraduationCap, Award, Star } from 'lucide-react';

export const About = () => {
  const education = [
    {
      degree: "B.Tech Information Technology",
      institution: "Misrimal Navajee Munoth Jain Engineering College",
      duration: "2023 - 2027",
      scoreLabel: "CGPA",
      score: "8.32 / 10"
    },
    {
      degree: "Higher Secondary (Class XII)",
      institution: "Tamil Nadu State Board",
      duration: "2023",
      scoreLabel: "Percentage",
      score: "78.6%"
    }
  ];


  return (
    <section id="about" className="py-20 border-t border-border bg-black/30">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="01"
          title="About Me"
          subtitle="My professional journey, academic background, and passion for engineering software solutions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Journey Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-text-secondary text-base leading-relaxed">
            <ScrollReveal direction="left" delay={0.1}>
              <p>
                I am a <strong className="text-white">Software Developer and Information Technology student</strong> based in Chennai, India, passionate about building full-stack web applications, backend systems, and scalable software solutions. My interest in technology is driven by solving real-world problems through practical and user-focused applications.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <p>
                Through academic projects, internships, and hackathons, I have gained hands-on experience in MERN stack development, RESTful API design, JWT authentication, Role-Based Access Control (RBAC), and MongoDB database management. These experiences have strengthened my understanding of modern software development practices.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.3}>
              <p>
                As a developer, I value clarity, performance, and long-term codebase maintainability. I am currently honing my skills in Data Structures & Algorithms, looking for opportunities to solve challenging engineering problems, and preparing for upcoming software development internships and placement drives.
              </p>
            </ScrollReveal>
          </div>

          {/* Education & CGPA Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* CGPA Card */}
            <ScrollReveal direction="right" delay={0.2}>
              <GlowCard className="flex items-center gap-5 border border-accent/20 bg-accent/5">
                <div className="p-3.5 rounded-lg bg-accent/15 text-accent">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs text-text-secondary uppercase tracking-widest font-mono">Academic Achievement</h4>
                  <p className="text-2xl font-bold text-white mt-1">CGPA: 8.32</p>
                  <p className="text-xs text-text-secondary mt-0.5">Misrimal Navajee Munoth Jain Engineering College</p>
                </div>
              </GlowCard>
            </ScrollReveal>

            {/* Education Timeline */}
            <ScrollReveal direction="right" delay={0.3}>
              <div className="glass-card p-6 rounded-xl border border-border">
                <div className="flex items-center gap-2 mb-6">
                  <GraduationCap className="w-5 h-5 text-accent" />
                  <h3 className="text-base font-semibold text-white">Education</h3>
                </div>

                <div className="relative border-l border-border pl-5 ml-2.5">
                  {education.map((edu, idx) => (
                    <div key={idx} className="relative mb-2">
                      {/* Node point marker */}
                      <span className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-accent border-[3px] border-bg"></span>

                      <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary font-mono mb-2">
                        <Calendar className="w-3 h-3" />
                        {edu.duration}
                      </span>

                      <h4 className="text-sm font-semibold text-white">{edu.degree}</h4>
                      <p className="text-xs text-text-secondary mt-1">{edu.institution}</p>

                      <div className="inline-flex items-center gap-1 mt-3 text-xs bg-white/5 border border-white/10 text-white px-2 py-0.5 rounded">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span>{edu.scoreLabel}: {edu.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
