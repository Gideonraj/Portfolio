import React, { useState, useEffect } from 'react';

export const HeroBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 500, y: 300 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
      {/* 1. Interactive Cursor Glow Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-700 opacity-60"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 211, 105, 0.08), transparent 70%)`
        }}
      />

      {/* 2. Architectural Dot Matrix Grid with Radial Fade Mask */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #393E46 1.2px, transparent 1.2px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 85%)'
        }}
      />

      {/* 3. Soft Ambient Charcoal & Yellow Auras */}
      <div className="absolute -top-20 -right-20 w-[620px] h-[620px] rounded-full bg-gradient-to-br from-[#FFD369]/10 via-[#393E46]/10 to-transparent blur-[120px] animate-pulse-slow" />
      <div className="absolute top-1/3 -left-32 w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-[#222831]/8 via-[#FFD369]/5 to-transparent blur-[120px]" />
      <div className="absolute -bottom-24 left-1/3 w-[500px] h-[500px] rounded-full bg-[#393E46]/8 blur-[130px]" />
    </div>
  );
};
