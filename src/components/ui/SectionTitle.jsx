import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const SectionTitle = ({ title, subtitle, number }) => {
  return (
    <ScrollReveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-2">
        {number && (
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            {number}
          </span>
        )}
        <span className="h-[1px] w-8 bg-accent/30"></span>
      </div>
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-sm md:text-base max-w-xl font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
};
