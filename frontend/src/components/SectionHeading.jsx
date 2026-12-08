import React from 'react';

export const SectionHeading = ({
  badge,
  title,
  subtitle,
  align = 'center',
  className = '',
  theme = 'light'
}) => {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center';
  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col ${alignClass} mb-12 md:mb-16 ${className}`}>
      {badge && (
        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 mb-3 text-xs tracking-wider font-heading font-bold uppercase rounded-full shadow-2xs border transition-colors ${
            isDark
              ? 'bg-[#393E46] text-[#FFD369] border-[#4E5561]'
              : 'bg-white text-[#222831] border-[#DFDFDF]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full bg-[#FFD369]`}
          />
          {badge}
        </span>
      )}
      {title && (
        <h2
          className={`text-3xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight leading-[1.08] transition-colors ${
            isDark ? 'text-white' : 'text-[#222831]'
          }`}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          className={`mt-3.5 max-w-2xl text-base md:text-lg leading-relaxed font-sans font-normal transition-colors ${
            isDark ? 'text-[#D5D8DC]' : 'text-[#393E46]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
