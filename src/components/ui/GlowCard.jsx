import React, { useState } from 'react';

export const GlowCard = ({ children, className = "", onClick }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 75; // Offset by half the width of glow-effect (150px)
    const y = e.clientY - rect.top - 75; // Offset by half the height of glow-effect (150px)
    setCoords({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`glow-card glass-card p-6 md:p-8 rounded-xl overflow-hidden cursor-default transition-all duration-500 hover:-translate-y-1 ${className}`}
    >
      <div 
        className="glow-effect" 
        style={{ 
          transform: `translate3d(${coords.x}px, ${coords.y}px, 0)`,
          left: 0,
          top: 0
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
