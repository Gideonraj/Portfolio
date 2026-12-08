import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import {
  Settings,
  Globe,
  Search,
  Save,
  CheckCircle,
  AlertCircle,
  Shield,
  FileText
} from 'lucide-react';

export const ManageSettings = () => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    site_name: 'Gideon Raj — Software Developer Portfolio',
    tagline: 'Turning Ideas Into Digital Experiences.',
    meta_description: 'Portfolio of Gideon Raj — Software Developer, Web & Mobile Application Developer, and Data Analytics Enthusiast.',
    meta_keywords: 'Gideon Raj, Software Developer, React, PHP, Laravel, MySQL, Flutter, Dart, Python, Tableau, Hyderabad',
    author_name: 'Gideon Raj',
    contact_email: 'gideongideon909@gmail.com',
    github_url: 'https://github.com/Gideonraj',
    linkedin_url: 'https://linkedin.com',
    resume_url: '/Portfolie/backend/uploads/profile/Gideon_Raj_Resume.pdf',
    is_maintenance: 0
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await api.getSettings();
      if (res.success && res.data) {
        setFormData({
          site_name: res.data.site_name || '',
          tagline: res.data.tagline || '',
          meta_description: res.data.meta_description || '',
          meta_keywords: res.data.meta_keywords || '',
          author_name: res.data.author_name || '',
          contact_email: res.data.contact_email || '',
          github_url: res.data.github_url || '',
          linkedin_url: res.data.linkedin_url || '',
          resume_url: res.data.resume_url || '',
          is_maintenance: res.data.is_maintenance ? 1 : 0
        });
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Failed to load settings from backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? 1 : 0) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setErrorMessage(null);
      setToastMessage(null);
      const res = await api.updateSettings(formData);
      if (res.success) {
        setToastMessage('Website & SEO settings updated successfully!');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update website settings.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Settings &amp; SEO">
        <Loader size="lg" text="Loading website settings..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Website &amp; SEO Settings"
      subtitle="Configure site branding, search engine optimization tags, metadata, and general configurations."
    >
      {toastMessage && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* General Site Branding */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-6">
          <h2 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
            <Globe className="w-4 h-4 text-portfolio-mocha" />
            Website Identity &amp; Branding
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Website Title
              </label>
              <input
                type="text"
                name="site_name"
                required
                value={formData.site_name}
                onChange={handleChange}
                placeholder="Gideon K. — Software Developer Portfolio"
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Author / Developer Name
              </label>
              <input
                type="text"
                name="author_name"
                required
                value={formData.author_name}
                onChange={handleChange}
                placeholder="Gideon K."
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Contact Inquiries Email
              </label>
              <input
                type="email"
                name="contact_email"
                value={formData.contact_email}
                onChange={handleChange}
                placeholder="gideon.dev@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Resume / CV Document URL
              </label>
              <input
                type="text"
                name="resume_url"
                value={formData.resume_url}
                onChange={handleChange}
                placeholder="/uploads/profile/resume.pdf"
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Default Site Tagline
            </label>
            <input
              type="text"
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              placeholder="Building Digital Experiences Through Code & Creativity."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
            />
          </div>
        </div>

        {/* SEO & Search Engine Metadata */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-6">
          <h2 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
            <Search className="w-4 h-4 text-portfolio-mocha" />
            SEO &amp; OpenGraph Metadata
          </h2>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Meta Description (Search Snippet)
            </label>
            <textarea
              name="meta_description"
              rows={3}
              value={formData.meta_description}
              onChange={handleChange}
              placeholder="Portfolio of Gideon K. — Senior Full-Stack Software Developer..."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-sans"
            />
            <span className="text-[11px] text-portfolio-taupe mt-1 block">
              Optimal length: 150-160 characters. Appears in Google search results and link previews.
            </span>
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Meta Keywords
            </label>
            <input
              type="text"
              name="meta_keywords"
              value={formData.meta_keywords}
              onChange={handleChange}
              placeholder="Software Developer, Full Stack, React, PHP, Laravel, MySQL, Flutter, AWS"
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-mono text-xs"
            />
          </div>
        </div>

        {/* Maintenance Toggle */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="is_maintenance"
              checked={formData.is_maintenance === 1}
              onChange={handleChange}
              className="w-4 h-4 text-portfolio-mocha rounded border-portfolio-beige focus:ring-portfolio-mocha"
            />
            <div>
              <span className="text-sm font-heading font-semibold text-portfolio-espresso block">
                Enable Maintenance Mode
              </span>
              <span className="text-xs text-portfolio-secondary">
                When active, displays a polite maintenance banner to public visitors while allowing admin access.
              </span>
            </div>
          </label>
        </div>

        <div className="flex items-center justify-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={Save}
            disabled={submitting}
          >
            {submitting ? 'Saving Settings...' : 'Save Settings & SEO'}
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
};
