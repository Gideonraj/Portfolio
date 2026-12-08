import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileDown, Menu, X, ShieldCheck, Terminal, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ profile }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isMainPage = location.pathname === '/';

  // Track active section on scroll
  useEffect(() => {
    if (!isMainPage) return;

    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMainPage]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', href: '/#home', id: 'home' },
    { name: 'About', href: '/#about', id: 'about' },
    { name: 'Skills', href: '/#skills', id: 'skills' },
    { name: 'Projects', href: '/#projects', id: 'projects' },
    { name: 'Experience', href: '/#experience', id: 'experience' },
    { name: 'Contact', href: '/#contact', id: 'contact' },
  ];

  const handleNavClick = (e, targetId) => {
    if (isMainPage) {
      e.preventDefault();
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(targetId);
      }
      setMobileOpen(false);
    }
  };

  const resumeUrl = profile?.resume_path || '/Portfolie/backend/uploads/profile/Gideon_Raj_Resume.pdf';

  return (
    <>
      {/* Floating Center Dock Navigation */}
      <header className="fixed top-5 left-0 right-0 z-50 flex items-center justify-center px-4 pointer-events-none">
        <nav
          className="pointer-events-auto inline-flex items-center gap-1 sm:gap-3 px-3 sm:px-5 py-2 rounded-full bg-[#222831]/95 text-[#EEEEEE] backdrop-blur-xl border border-[#393E46] shadow-elevated transition-all duration-300 hover:border-[#FFD369]/50"
          aria-label="Primary Navigation"
        >
          {/* Brand Monogram */}
          <a
            href="/#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2 pl-1 pr-2 sm:pr-3 py-1 text-xs font-heading font-black tracking-tighter text-white group"
          >
            <span className="w-7 h-7 rounded-full bg-[#FFD369] text-[#222831] flex items-center justify-center font-black text-xs shadow-2xs group-hover:scale-105 transition-transform">
              G
            </span>
            <span className="hidden md:inline font-bold text-xs tracking-tight text-white uppercase">
              GIDEON RAJ
            </span>
          </a>

          {/* Vertical Divider */}
          <div className="h-4 w-px bg-[#393E46] hidden md:block" />

          {/* Desktop Navigation Links */}
          <ul className="hidden sm:flex items-center gap-1 text-xs">
            {navLinks.map((link) => {
              const isActive = isMainPage ? activeSection === link.id : location.pathname === link.href;
              return (
                <li key={link.name}>
                  {isMainPage ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold tracking-wide transition-all duration-200 ${
                        isActive
                          ? 'text-[#222831] bg-[#FFD369] shadow-sm'
                          : 'text-[#D5D8DC] hover:text-white hover:bg-[#393E46]'
                      }`}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="px-3.5 py-1.5 rounded-full text-xs font-heading font-bold tracking-wide text-[#D5D8DC] hover:text-white hover:bg-[#393E46] transition-all"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile Quick Switcher Links */}
          <div className="flex sm:hidden items-center gap-1 text-xs">
            {['home', 'projects', 'contact'].map((sec) => (
              <a
                key={sec}
                href={`/#${sec}`}
                onClick={(e) => handleNavClick(e, sec)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-heading font-bold capitalize ${
                  activeSection === sec
                    ? 'text-[#222831] bg-[#FFD369]'
                    : 'text-[#D5D8DC]'
                }`}
              >
                {sec}
              </a>
            ))}
          </div>

          {/* Vertical Separator Divider */}
          <div className="h-4 w-px bg-[#393E46] mx-0.5 sm:mx-1 flex-shrink-0" />

          {/* Right Action Icons: Resume, Admin & Mobile Trigger */}
          <div className="flex items-center gap-1.5">
            {/* Resume Button */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD369] text-[#222831] hover:bg-[#F5C44B] text-xs font-heading font-bold shadow-2xs transition-all hover:scale-105"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </a>

            {/* Admin Portal Indicator Link */}
            {isAuthenticated ? (
              <Link
                to="/admin/dashboard"
                className="p-1.5 rounded-full bg-[#393E46] text-[#FFD369] hover:bg-[#4E5561] transition-colors"
                title="Admin Control Center"
              >
                <ShieldCheck className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="p-1.5 rounded-full text-[#9CA3AF] hover:text-[#FFD369] hover:bg-[#393E46] transition-colors"
                title="Admin Login"
              >
                <Terminal className="w-3.5 h-3.5" />
              </Link>
            )}

            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="sm:hidden p-1.5 rounded-full text-[#D5D8DC] hover:text-white hover:bg-[#393E46] transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Panel */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#222831]/80 backdrop-blur-md sm:hidden flex flex-col justify-center px-6">
          <div className="bg-[#222831] border border-[#393E46] rounded-3xl p-6 shadow-elevated space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-[#393E46]">
              <span className="font-heading font-black text-white text-base tracking-tight">
                GIDEON RAJ PORTFOLIO
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-[#D5D8DC] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {isMainPage ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`block px-4 py-2.5 rounded-2xl text-sm font-heading font-bold transition-all ${
                        activeSection === link.id
                          ? 'bg-[#FFD369] text-[#222831]'
                          : 'text-[#D5D8DC] hover:bg-[#393E46] hover:text-white'
                      }`}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-2.5 rounded-2xl text-sm font-heading font-bold text-[#D5D8DC] hover:bg-[#393E46] hover:text-white"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#393E46] flex items-center justify-between">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FFD369] text-[#222831] text-xs font-heading font-bold hover:bg-[#F5C44B] transition-all"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <Link
                to={isAuthenticated ? '/admin/dashboard' : '/admin/login'}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-mono text-[#D5D8DC] hover:text-[#FFD369] flex items-center gap-1"
              >
                <span>{isAuthenticated ? 'Admin Panel' : 'Staff Login'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
