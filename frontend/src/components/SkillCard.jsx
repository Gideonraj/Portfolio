import React from 'react';
import * as LucideIcons from 'lucide-react';

const BRAND_COLORS = {
  'react.js': '#61DAFB',
  'react': '#61DAFB',
  'php': '#777BB4',
  'laravel': '#FF2D20',
  'mysql': '#4479A1',
  'sql queries': '#4479A1',
  'database design': '#FFD369',
  'flutter': '#02569B',
  'dart': '#0175C2',
  'python': '#3776AB',
  'pandas': '#150458',
  'tableau': '#E97627',
  'excel': '#217346',
  'javascript': '#F7DF1E',
  'html5': '#E34F26',
  'html': '#E34F26',
  'css3': '#1572B6',
  'css': '#1572B6',
  'tailwind css': '#38B2AC',
  'vite': '#646CFF',
  'aws': '#FF9900',
  'rest apis': '#FFD369',
  'git': '#F05032',
  'github': '#FFFFFF',
  'vs code': '#007ACC',
  'xampp': '#FB7A24'
};

export const SkillCard = ({ skill, theme = 'light' }) => {
  const { name, category, icon, proficiency } = skill;
  const isDark = theme === 'dark';

  // Resolve Lucide Icon dynamically
  const IconComponent = LucideIcons[icon] || LucideIcons.Code2 || LucideIcons.Terminal || LucideIcons.Cpu;
  const brandColor = BRAND_COLORS[name.toLowerCase()] || '#FFD369';

  return (
    <div
      className={`group relative p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-default ${
        isDark
          ? 'bg-[#393E46] border border-[#4E5561] hover:border-[#FFD369] hover:shadow-[0_10px_30px_rgba(255,211,105,0.15)] text-white'
          : 'bg-white border border-[#DFDFDF] hover:border-[#FFD369] hover:shadow-[0_10px_30px_rgba(34,40,49,0.08)] text-[#222831]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`p-2.5 rounded-xl transition-all duration-300 shadow-2xs ${
            isDark
              ? 'bg-[#222831] text-[#FFD369] border border-[#4E5561] group-hover:bg-[#FFD369] group-hover:text-[#222831] group-hover:border-[#FFD369]'
              : 'bg-[#222831] text-[#FFD369] border border-[#222831] group-hover:bg-[#FFD369] group-hover:text-[#222831] group-hover:border-[#FFD369]'
          }`}
        >
          <IconComponent className="w-5 h-5 stroke-[2.2]" />
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: brandColor }}
          />
          <span
            className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
              isDark
                ? 'text-[#D5D8DC] bg-[#222831] border-[#4E5561]'
                : 'text-[#393E46] bg-[#EEEEEE] border-[#DFDFDF]'
            }`}
          >
            {category}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <h4
          className={`text-base font-heading font-black tracking-tight transition-colors ${
            isDark
              ? 'text-white group-hover:text-[#FFD369]'
              : 'text-[#222831] group-hover:text-[#393E46]'
          }`}
        >
          {name}
        </h4>

        {/* Optional proficiency indicator */}
        {proficiency !== null && proficiency !== undefined && proficiency !== '' && (
          <div className="mt-3">
            <div
              className={`flex items-center justify-between text-[11px] font-mono mb-1 ${
                isDark ? 'text-[#D5D8DC]' : 'text-[#687282]'
              }`}
            >
              <span>Proficiency</span>
              <span className={`font-bold ${isDark ? 'text-[#FFD369]' : 'text-[#222831]'}`}>
                {proficiency}%
              </span>
            </div>
            <div
              className={`w-full h-1.5 rounded-full overflow-hidden ${
                isDark ? 'bg-[#222831]' : 'bg-[#EEEEEE]'
              }`}
            >
              <div
                className="h-full rounded-full transition-all duration-700 bg-[#FFD369]"
                style={{ width: `${Math.min(100, Math.max(0, proficiency))}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
