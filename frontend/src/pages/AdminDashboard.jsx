import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Loader } from '../components/Loader';
import { Button } from '../components/Button';
import {
  FolderGit2,
  Cpu,
  Briefcase,
  MessageSquare,
  Plus,
  ArrowRight,
  CheckCircle,
  Clock,
  Sparkles,
  Award,
  GraduationCap,
  User,
  Settings,
  Share2,
  ExternalLink
} from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await api.getDashboardStats();
      if (res.success) {
        setStats(res.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const markMessageRead = async (id) => {
    try {
      await api.updateMessageStatus(id, 'read');
      fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="System Overview">
        <Loader size="lg" text="Loading dashboard metrics..." />
      </AdminLayout>
    );
  }

  const counts = stats?.counts || {};
  const recentMessages = stats?.recent_messages || [];
  const recentProjects = stats?.recent_projects || [];

  return (
    <AdminLayout
      title="System Overview"
      subtitle="Real-time statistics, dynamic modules, and quick management shortcuts."
    >
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
        <Link
          to="/admin/projects"
          className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5 block"
        >
          <div className="flex items-center justify-between text-portfolio-mocha mb-3">
            <span className="text-xs font-heading font-semibold uppercase tracking-wider text-portfolio-taupe">
              Projects
            </span>
            <FolderGit2 className="w-5 h-5 text-portfolio-mocha" />
          </div>
          <p className="font-heading font-bold text-3xl text-portfolio-espresso">
            {counts.projects || 0}
          </p>
          <span className="text-xs text-portfolio-secondary mt-1 block">
            Manage case studies &rarr;
          </span>
        </Link>

        <Link
          to="/admin/skills"
          className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5 block"
        >
          <div className="flex items-center justify-between text-portfolio-mocha mb-3">
            <span className="text-xs font-heading font-semibold uppercase tracking-wider text-portfolio-taupe">
              Skills
            </span>
            <Cpu className="w-5 h-5 text-portfolio-mocha" />
          </div>
          <p className="font-heading font-bold text-3xl text-portfolio-espresso">
            {counts.skills || 0}
          </p>
          <span className="text-xs text-portfolio-secondary mt-1 block">
            Across 6 categories &rarr;
          </span>
        </Link>

        <Link
          to="/admin/messages"
          className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5 block"
        >
          <div className="flex items-center justify-between text-portfolio-mocha mb-3">
            <span className="text-xs font-heading font-semibold uppercase tracking-wider text-portfolio-taupe">
              Inquiries
            </span>
            <MessageSquare className="w-5 h-5 text-portfolio-mocha" />
          </div>
          <div className="flex items-baseline gap-2">
            <p className="font-heading font-bold text-3xl text-portfolio-espresso">
              {counts.messages?.total || 0}
            </p>
            {counts.messages?.unread > 0 && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                {counts.messages.unread} new
              </span>
            )}
          </div>
          <span className="text-xs text-portfolio-secondary mt-1 block">
            Review contact messages &rarr;
          </span>
        </Link>

        <Link
          to="/admin/experience"
          className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5 block"
        >
          <div className="flex items-center justify-between text-portfolio-mocha mb-3">
            <span className="text-xs font-heading font-semibold uppercase tracking-wider text-portfolio-taupe">
              Experience
            </span>
            <Briefcase className="w-5 h-5 text-portfolio-mocha" />
          </div>
          <p className="font-heading font-bold text-3xl text-portfolio-espresso">
            {counts.experience || 0}
          </p>
          <span className="text-xs text-portfolio-secondary mt-1 block">
            Timeline positions &rarr;
          </span>
        </Link>
      </div>

      {/* Quick Navigation Modules Bento Grid */}
      <div className="mb-10">
        <h2 className="text-lg font-heading font-bold text-portfolio-espresso mb-4">
          Core Module Shortcuts
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/admin/hero"
            className="p-5 rounded-2xl bg-white border border-portfolio-beige shadow-subtle hover:border-portfolio-mocha hover:shadow-card transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-portfolio-bg text-portfolio-mocha">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm text-portfolio-espresso">
                  Hero Section
                </h3>
                <span className="text-xs text-portfolio-secondary">
                  Badges, headline, CTAs
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-portfolio-taupe" />
          </Link>

          <Link
            to="/admin/about"
            className="p-5 rounded-2xl bg-white border border-portfolio-beige shadow-subtle hover:border-portfolio-mocha hover:shadow-card transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-portfolio-bg text-portfolio-mocha">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm text-portfolio-espresso">
                  About Section
                </h3>
                <span className="text-xs text-portfolio-secondary">
                  Background &amp; goals
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-portfolio-taupe" />
          </Link>

          <Link
            to="/admin/social-links"
            className="p-5 rounded-2xl bg-white border border-portfolio-beige shadow-subtle hover:border-portfolio-mocha hover:shadow-card transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-portfolio-bg text-portfolio-mocha">
                <Share2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm text-portfolio-espresso">
                  Social Links
                </h3>
                <span className="text-xs text-portfolio-secondary">
                  GitHub, LinkedIn, Email
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-portfolio-taupe" />
          </Link>

          <Link
            to="/admin/settings"
            className="p-5 rounded-2xl bg-white border border-portfolio-beige shadow-subtle hover:border-portfolio-mocha hover:shadow-card transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-portfolio-bg text-portfolio-mocha">
                <Settings className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm text-portfolio-espresso">
                  Settings &amp; SEO
                </h3>
                <span className="text-xs text-portfolio-secondary">
                  Site metadata &amp; resume
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-portfolio-taupe" />
          </Link>
        </div>
      </div>

      {/* Two Column Section: Recent Messages & Featured Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-portfolio-mocha" />
              Recent Contact Messages
            </h3>
            <Link
              to="/admin/messages"
              className="text-xs font-heading font-semibold text-portfolio-mocha hover:text-portfolio-espresso flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-portfolio-beige">
            {recentMessages.length === 0 ? (
              <p className="text-sm text-portfolio-secondary py-6 text-center font-sans">
                No recent contact messages received.
              </p>
            ) : (
              recentMessages.map((msg) => (
                <div key={msg.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-heading font-bold text-portfolio-espresso">
                        {msg.name}
                      </span>
                      {msg.status === 'unread' && (
                        <span className="px-1.5 py-0.2 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-portfolio-mocha font-medium truncate max-w-xs">
                      {msg.subject}
                    </p>
                    <span className="text-[11px] text-portfolio-taupe font-mono">
                      {msg.email} &bull; {new Date(msg.created_at).toLocaleDateString()}
                    </span>
                  </div>

                  {msg.status === 'unread' && (
                    <button
                      onClick={() => markMessageRead(msg.id)}
                      className="p-1.5 text-xs text-portfolio-mocha hover:bg-portfolio-bg rounded-lg transition-colors flex items-center gap-1"
                      title="Mark as read"
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Featured Projects Overview */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-portfolio-mocha" />
              Recent Projects
            </h3>
            <Link
              to="/admin/projects"
              className="text-xs font-heading font-semibold text-portfolio-mocha hover:text-portfolio-espresso flex items-center gap-1"
            >
              <span>Manage Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-portfolio-beige">
            {recentProjects.length === 0 ? (
              <p className="text-sm text-portfolio-secondary py-6 text-center font-sans">
                No projects uploaded yet.
              </p>
            ) : (
              recentProjects.map((p) => (
                <div key={p.id} className="py-3 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-heading font-bold text-portfolio-espresso">
                      {p.title}
                    </h4>
                    <span className="text-[11px] text-portfolio-taupe font-mono">
                      {p.category} &bull; {p.featured ? 'Featured' : 'Standard'}
                    </span>
                  </div>
                  <Link
                    to="/admin/projects"
                    className="p-1.5 text-portfolio-secondary hover:text-portfolio-mocha"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
