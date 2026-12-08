import React, { useState, useEffect } from 'react';

export const GlobalBackground = () => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 select-none">
      {/* 1. Ultra-subtle cursor spotlight across the viewport */}
      <div
        className="absolute inset-0 transition-opacity duration-500 opacity-40 pointer-events-none"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 211, 105, 0.04), transparent 70%)`
        }}
      />

      {/* 2. Minimalist Corner Alignment Crosshairs */}
      <div className="absolute top-6 left-6 text-[#393E46]/25 font-mono text-xs hidden sm:block">+</div>
      <div className="absolute top-6 right-6 text-[#393E46]/25 font-mono text-xs hidden sm:block">+</div>
      <div className="absolute bottom-6 left-6 text-[#393E46]/25 font-mono text-xs hidden sm:block">+</div>
      <div className="absolute bottom-6 right-6 text-[#393E46]/25 font-mono text-xs hidden sm:block">+</div>
    </div>
  );
};
