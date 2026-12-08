import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { Loader } from '../components/Loader';
import { Button } from '../components/Button';
import { ExternalLink, X } from 'lucide-react';
import { Github } from '../components/SocialIcons';

export const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    api.getProjects()
      .then(res => setProjects(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const filtered = category === 'All' ? projects : projects.filter((p) => p.category === category);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#222831] flex items-center justify-center font-sans">
        <Loader text="Loading Projects..." />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 radial-glow-grid text-[#222831] min-h-screen">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          badge="Works &amp; Case Studies"
          title="All Software &amp; Engineering Projects"
          subtitle="Featured works in web applications, scalable backends, and mobile development."
          theme="light"
        />

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 text-xs md:text-sm font-heading font-bold rounded-full transition-all duration-200 cursor-pointer ${
                category === cat
                  ? 'bg-[#FFD369] text-[#222831] shadow-sm font-black'
                  : 'bg-white text-[#393E46] hover:text-[#222831] hover:border-[#FFD369] border border-[#DFDFDF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((proj, idx) => (
            <div key={proj.id} className="relative group">
              {(proj.featured === 1 || idx === 0) && (
                <div
                  className="absolute -inset-1 rounded-3xl pointer-events-none -z-10 blur-xl opacity-75"
                  style={{
                    background: 'radial-gradient(ellipse at center, rgba(255, 211, 105, 0.15), transparent 70%)'
                  }}
                />
              )}
              <ProjectCard
                project={proj}
                theme="light"
                onSelect={(p) => setSelectedProject(p)}
                onViewDetails={(p) => setSelectedProject(p)}
              />
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#222831]/80 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl bg-[#393E46] text-white rounded-3xl shadow-elevated border border-[#4E5561] max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-2xl bg-[#222831] text-[#D5D8DC] hover:text-[#FFD369] border border-[#4E5561] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {selectedProject.image && (
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-[#222831] border border-[#4E5561]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider bg-[#222831] text-[#FFD369] rounded-full border border-[#4E5561]">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-heading font-black text-2xl md:text-3xl text-white mt-3">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="space-y-2">
                  <h4 className="font-heading font-black text-xs text-[#FFD369] uppercase tracking-wider">
                    Overview &amp; Implementation
                  </h4>
                  <p className="text-sm text-[#D5D8DC] leading-relaxed font-sans">
                    {selectedProject.long_description || selectedProject.description}
                  </p>
                </div>

                {selectedProject.tech_stack && (
                  <div className="space-y-2">
                    <h4 className="font-heading font-black text-xs text-[#FFD369] uppercase tracking-wider">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech_stack.split(',').map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-xl bg-[#222831] border border-[#4E5561] text-xs font-mono font-bold text-[#FFD369]"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#4E5561] flex items-center justify-end gap-3">
                {selectedProject.github_url && (
                  <a
                    href={selectedProject.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-[#4E5561] text-xs font-heading font-bold text-[#D5D8DC] hover:text-white bg-[#222831] hover:bg-[#4E5561] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Repository</span>
                  </a>
                )}
                {selectedProject.live_url && (
                  <a
                    href={selectedProject.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FFD369] hover:bg-[#F5C44B] text-[#222831] text-xs font-heading font-bold transition-colors shadow-sm"
                  >
                    <span>Launch Live</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
