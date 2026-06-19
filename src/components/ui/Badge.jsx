import React from 'react';

export const Badge = ({ children, variant = "default", className = "" }) => {
  const baseStyle = "inline-flex items-center justify-center text-xs font-medium px-2.5 py-0.5 rounded-full transition-all duration-300";
  
  const variants = {
    default: "bg-surface-2 text-text-secondary border border-border hover:border-text-secondary/20",
    accent: "bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20",
    success: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    mono: "font-mono bg-white/5 text-text-secondary border border-white/10 hover:border-white/20"
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
