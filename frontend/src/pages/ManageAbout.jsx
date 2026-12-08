import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import {
  User,
  Save,
  CheckCircle,
  AlertCircle,
  Upload,
  BookOpen,
  Target,
  Sparkles,
  MapPin
} from 'lucide-react';

export const ManageAbout = () => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    title: 'Passionate About Technology. Focused on Building.',
    intro: '',
    technical_background: '',
    software_interests: '',
    career_objectives: '',
    opportunity_availability: 'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
    location: 'Hyderabad, India',
    profile_image: ''
  });

  useEffect(() => {
    loadAbout();
  }, []);

  const loadAbout = async () => {
    try {
      setLoading(true);
      const res = await api.getAbout();
      if (res.success && res.data) {
        setFormData({
          title: res.data.title || 'About Me',
          intro: res.data.intro || '',
          technical_background: res.data.technical_background || '',
          software_interests: res.data.software_interests || '',
          career_objectives: res.data.career_objectives || '',
          opportunity_availability: res.data.opportunity_availability || '',
          location: res.data.location || '',
          profile_image: res.data.profile_image || ''
        });
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Failed to load about section from backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      setErrorMessage(null);
      const res = await api.uploadFile(file, 'profile');
      if (res.success && res.data?.url) {
        setFormData((prev) => ({ ...prev, profile_image: res.data.url }));
        setToastMessage('About profile image uploaded successfully.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Image upload failed. Ensure image is < 5MB (JPG, PNG, WebP).');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setErrorMessage(null);
      setToastMessage(null);
      const res = await api.updateAbout(formData);
      if (res.success) {
        setToastMessage('About section updated successfully! Reflected on live portfolio.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update about section.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="About Section">
        <Loader size="lg" text="Loading about section..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="About Section Management"
      subtitle="Manage your professional background, software interests, career goals, and availability."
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
        {/* Professional Introduction */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-6">
          <h2 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
            <User className="w-4 h-4 text-portfolio-mocha" />
            Professional Introduction
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Section Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Opportunity Availability
              </label>
              <input
                type="text"
                name="opportunity_availability"
                value={formData.opportunity_availability}
                onChange={handleChange}
                placeholder="e.g. Open to Internship & Full-Time Opportunities"
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Primary Introduction Bio *
            </label>
            <textarea
              name="intro"
              required
              rows={4}
              value={formData.intro}
              onChange={handleChange}
              placeholder="I am a full-stack software engineer passionate about..."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-sans"
            />
          </div>
        </div>

        {/* Technical Background & Software Interests Bento Data */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-6">
          <h2 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-portfolio-mocha" />
            Background &amp; Interests
          </h2>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Technical Background
            </label>
            <textarea
              name="technical_background"
              rows={3}
              value={formData.technical_background}
              onChange={handleChange}
              placeholder="Extensive background in architecting end-to-end web applications with React 19, Core PHP 8, Laravel, and MySQL..."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Software Development Interests
            </label>
            <textarea
              name="software_interests"
              rows={3}
              value={formData.software_interests}
              onChange={handleChange}
              placeholder="Modern Web Architecture, Cloud Infrastructure, Mobile Development with Flutter, Clean Code & Test-Driven Development..."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Career Objectives
            </label>
            <textarea
              name="career_objectives"
              rows={3}
              value={formData.career_objectives}
              onChange={handleChange}
              placeholder="To lead high-impact engineering teams, build resilient enterprise software products, and contribute to open source..."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Location / Timezone
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Kolkata, India (Remote & Worldwide)"
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={Save}
            disabled={submitting}
          >
            {submitting ? 'Saving Changes...' : 'Save About Settings'}
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
};
