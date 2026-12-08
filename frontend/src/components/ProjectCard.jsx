import React from 'react';
import { ExternalLink, ArrowUpRight, Code, Sparkles } from 'lucide-react';
import { Github } from './SocialIcons';

export const ProjectCard = ({ project, onSelect, onViewDetails, theme = 'light' }) => {
  const {
    title,
    description,
    image,
    tech_stack,
    github_url,
    live_url,
    category,
    featured
  } = project;

  const handleOpenDetails = () => {
    if (onViewDetails) {
      onViewDetails(project);
    } else if (onSelect) {
      onSelect(project);
    }
  };

  // Split comma-separated tech stack
  const tags = tech_stack ? tech_stack.split(',').map((t) => t.trim()).filter(Boolean) : [];
  const isLight = theme === 'light';

  return (
    <div
      className={`group flex flex-col h-full overflow-hidden rounded-3xl transition-all duration-300 shadow-card hover:shadow-card-hover ${
        isLight
          ? 'bg-white border border-[#DFDFDF] hover:border-[#FFD369]'
          : 'bg-[#393E46] border border-[#4E5561] hover:border-[#FFD369]'
      }`}
    >
      {/* Thumbnail Area */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#222831]">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#9CA3AF] p-6">
            <Code className="w-12 h-12 mb-2 stroke-[1.8] text-[#FFD369]" />
            <span className="text-xs uppercase tracking-wider font-heading font-bold">Software Project</span>
          </div>
        )}

        {/* Floating Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          {category && (
            <span className="px-3 py-1 text-[11px] font-heading font-bold uppercase tracking-wider bg-[#222831]/90 backdrop-blur-md text-[#FFD369] rounded-full shadow-sm border border-[#4E5561]">
              {category}
            </span>
          )}
          {featured === 1 && (
            <span className="px-3 py-1 text-[11px] font-heading font-bold uppercase tracking-wider bg-[#FFD369] text-[#222831] rounded-full shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Body Area */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
        <div>
          <h3
            className={`text-xl sm:text-2xl font-heading font-black transition-colors leading-snug ${
              isLight ? 'text-[#222831] group-hover:text-[#FFD369]' : 'text-white group-hover:text-[#FFD369]'
            }`}
          >
            {title}
          </h3>

          <p
            className={`mt-3 text-sm line-clamp-3 leading-relaxed font-sans ${
              isLight ? 'text-[#393E46]' : 'text-[#D5D8DC]'
            }`}
          >
            {description}
          </p>

          {/* Tech tags */}
          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded-lg border ${
                    isLight
                      ? 'text-[#222831] bg-[#EEEEEE] border-[#DFDFDF]'
                      : 'text-[#FFD369] bg-[#222831] border-[#4E5561]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div
          className={`mt-6 pt-5 flex items-center justify-between border-t ${
            isLight ? 'border-[#DFDFDF]' : 'border-[#4E5561]'
          }`}
        >
          <button
            type="button"
            onClick={handleOpenDetails}
            className="text-xs sm:text-sm font-heading font-bold text-[#222831] hover:text-[#FFD369] inline-flex items-center gap-1.5 group/btn cursor-pointer transition-colors"
          >
            <span>Case Study</span>
            <ArrowUpRight className="w-4 h-4 text-[#FFD369] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-2">
            {github_url && (
              <a
                href={github_url}
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-xl transition-all ${
                  isLight
                    ? 'text-[#222831] hover:text-[#222831] hover:bg-[#FFD369] bg-[#EEEEEE] border border-[#DFDFDF]'
                    : 'text-[#D5D8DC] hover:text-[#222831] hover:bg-[#FFD369] bg-[#222831] border border-[#4E5561]'
                }`}
                title="View Source Code"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {live_url && (
              <a
                href={live_url}
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-xl transition-all ${
                  isLight
                    ? 'text-[#222831] hover:text-[#222831] hover:bg-[#FFD369] bg-[#EEEEEE] border border-[#DFDFDF]'
                    : 'text-[#FFD369] hover:text-[#222831] hover:bg-[#FFD369] bg-[#222831] border border-[#4E5561]'
                }`}
                title="Live Demonstration"
                aria-label="Live Demo Link"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
