import React from 'react';
import { ArrowUp, Mail, Heart, Sparkles, MapPin } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export const Footer = ({ profile }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#222831] border-t border-[#393E46] py-14 transition-colors relative z-10 text-white">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-[#393E46]">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#FFD369] text-[#222831] flex items-center justify-center font-heading font-black text-lg shadow-sm">
                G
              </span>
              <span className="font-heading font-black text-2xl text-white tracking-tight">
                GIDEON RAJ
              </span>
            </div>
            <p className="max-w-md text-sm text-[#D5D8DC] leading-relaxed font-sans">
              {profile?.tagline || 'Building Digital Experiences. I develop responsive web applications, scalable backend solutions and cross-platform mobile applications.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 text-[#FFD369] hover:text-[#222831] bg-[#393E46] hover:bg-[#FFD369] rounded-xl border border-[#4E5561] transition-all hover:scale-105"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 text-[#FFD369] hover:text-[#222831] bg-[#393E46] hover:bg-[#FFD369] rounded-xl border border-[#4E5561] transition-all hover:scale-105"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="p-2.5 text-[#FFD369] hover:text-[#222831] bg-[#393E46] hover:bg-[#FFD369] rounded-xl border border-[#4E5561] transition-all hover:scale-105"
                  aria-label="Send Direct Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation Shortcuts */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFD369] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm font-sans text-[#D5D8DC]">
              <li>
                <a href="/#home" className="hover:text-[#FFD369] transition-colors">Home</a>
              </li>
              <li>
                <a href="/#about" className="hover:text-[#FFD369] transition-colors">About</a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-[#FFD369] transition-colors">Skills</a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-[#FFD369] transition-colors">Projects</a>
              </li>
              <li>
                <a href="/#experience" className="hover:text-[#FFD369] transition-colors">Experience</a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-[#FFD369] transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Quick Contact & Info */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFD369] mb-4">
              Status &amp; Availability
            </h4>
            <div className="space-y-3 text-sm text-[#D5D8DC] font-sans">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#393E46] text-[#FFD369] text-xs font-mono font-bold border border-[#4E5561]">
                <span className="w-2 h-2 rounded-full bg-[#FFD369] animate-pulse" />
                <span>Open for Opportunities</span>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-[#D5D8DC]">
                <MapPin className="w-3.5 h-3.5 text-[#FFD369]" />
                <span>{profile?.location || 'Hyderabad, India'}</span>
              </p>
              <p className="text-xs text-[#D5D8DC]/70 font-mono pt-1">
                B.Tech in Computer Science &amp; Data Science (2024 &ndash; Present)
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#D5D8DC]">
          <p>
            &copy; {currentYear} <strong className="text-white font-heading">Gideon Raj</strong>. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#393E46] text-[#FFD369] hover:bg-[#FFD369] hover:text-[#222831] border border-[#4E5561] transition-all font-heading font-bold cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
