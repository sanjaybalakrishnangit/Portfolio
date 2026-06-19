import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { FileDown, Eye, Info } from 'lucide-react';

export const Resume = () => {
  const resumeUrl = "/resume.pdf";

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Sanjay_B_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20 border-t border-border bg-black/30">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionTitle
          number="11"
          title="Resume"
          subtitle="View or download my resume highlighting education, internship experience, technical skills, and software development projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Information & Download Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <ScrollReveal direction="left" className="h-full flex flex-col gap-6">
              <GlowCard className="border border-border bg-surface-2/10 p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 mb-4 text-accent">
                    <Info className="w-4 h-4" />
                    <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">Document Notes</span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-3">Professional Resume</h3>

                  <p className="text-text-secondary text-xs leading-relaxed mb-4">
                    My resume highlights my education, internship experience, technical skills, software projects, and practical experience in full-stack and backend development.
                  </p>
                </div>

                <button
                  onClick={triggerDownload}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-dark transition-all shadow-glow hover:shadow-glow-lg cursor-pointer"
                >
                  <FileDown className="w-4.5 h-4.5" />
                  <span>Download Resume</span>
                </button>
              </GlowCard>
            </ScrollReveal>
          </div>

          {/* Interactive Embed Preview Panel */}
          <div className="lg:col-span-8">
            <ScrollReveal direction="right" className="h-full">
              <div className="glass-card rounded-xl border border-border overflow-hidden h-[450px] relative flex flex-col justify-between">

                {/* Embed header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2/45">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4.5 h-4.5 text-text-secondary" />
                    <span className="text-xs font-semibold text-white tracking-wide">Document Preview</span>
                  </div>
                  <span className="text-[10px] text-text-secondary/50 font-mono">Format: PDF</span>
                </div>

                {/* PDF rendering/fallback wrapper */}
                <div className="w-full flex-grow bg-surface-2/10 relative">
                  {/* Real object embed */}
                  <object
                    data={resumeUrl}
                    type="application/pdf"
                    className="w-full h-full border-none"
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <FileDown className="w-10 h-10 text-accent/60 mb-4 animate-bounce" />
                      <p className="text-sm font-semibold text-white mb-2">Browser Preview Unsupported</p>
                      <p className="text-xs text-text-secondary max-w-xs leading-relaxed mb-6">
                        Your browser doesn't support embedding PDF files. Please click the button below to download the CV and view locally.
                      </p>
                      <button
                        onClick={triggerDownload}
                        className="py-2.5 px-5 rounded-lg bg-surface-2 border border-border text-white text-xs font-semibold hover:bg-surface hover:border-white/20 transition-all cursor-pointer"
                      >
                        Download PDF File
                      </button>
                    </div>
                  </object>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};
export default Resume;
