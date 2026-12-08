import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Sparkles,
  User,
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Share2,
  MessageSquare,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const AdminLayout = ({ children, title, subtitle, actionButton }) => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
    { name: 'Hero Section', path: '/admin/hero', icon: Sparkles },
    { name: 'About Section', path: '/admin/about', icon: User },
    { name: 'Projects', path: '/admin/projects', icon: FolderGit2 },
    { name: 'Skills', path: '/admin/skills', icon: Cpu },
    { name: 'Experience', path: '/admin/experience', icon: Briefcase },
    { name: 'Education', path: '/admin/education', icon: GraduationCap },
    { name: 'Certifications', path: '/admin/certifications', icon: Award },
    { name: 'Social Links', path: '/admin/social-links', icon: Share2 },
    { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
    { name: 'Settings & SEO', path: '/admin/settings', icon: Settings },
    { name: 'Profile & Resume', path: '/admin/profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-portfolio-bg flex flex-col font-sans">
      {/* Top Admin Header Bar */}
      <header className="bg-portfolio-card border-b border-portfolio-beige px-6 py-3.5 flex items-center justify-between sticky top-0 z-40 shadow-subtle">
        <div className="flex items-center gap-3">
          <Link to="/admin" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-portfolio-mocha text-white flex items-center justify-center font-heading font-bold text-sm shadow-sm">
              G
            </span>
            <span className="font-heading font-bold text-base md:text-lg text-portfolio-espresso tracking-tight">
              Developer CMS
            </span>
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active Session
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold font-heading text-portfolio-secondary hover:text-portfolio-mocha px-3 py-1.5 rounded-xl bg-portfolio-bg border border-portfolio-beige transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center gap-2 pl-3 border-l border-portfolio-beige">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-heading font-bold text-portfolio-espresso leading-tight">
                {admin?.name || 'Administrator'}
              </span>
              <span className="text-[11px] font-mono text-portfolio-taupe">
                {admin?.email}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 text-portfolio-secondary hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors"
              title="Logout from CMS"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Admin Body Container */}
      <div className="flex-grow flex flex-col md:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-portfolio-card border-r border-portfolio-beige/80 p-4 md:p-5 flex-shrink-0">
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-thin">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs md:text-sm font-heading font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-portfolio-mocha text-white shadow-sm'
                        : 'text-portfolio-espresso/80 hover:text-portfolio-mocha hover:bg-portfolio-beige/50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Content Area */}
        <main className="flex-grow p-6 md:p-10 max-w-7xl mx-auto w-full">
          {(title || actionButton) && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-portfolio-beige/80">
              <div>
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-portfolio-espresso tracking-tight">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs md:text-sm text-portfolio-secondary mt-1 font-sans">
                    {subtitle}
                  </p>
                )}
              </div>
              {actionButton && <div>{actionButton}</div>}
            </div>
          )}

          {children}
        </main>
      </div>
    </div>
  );
};
