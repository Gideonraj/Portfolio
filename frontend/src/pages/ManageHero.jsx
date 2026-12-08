import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import {
  Sparkles,
  Save,
  CheckCircle,
  AlertCircle,
  Upload,
  Link as LinkIcon,
  Eye
} from 'lucide-react';

export const ManageHero = () => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    badge_text: 'OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES',
    greeting: "Hello, I'm Gideon Raj",
    headline: 'Turning Ideas Into Digital Experiences.',
    subheadline: 'I build responsive web applications, develop backend solutions, explore mobile technologies and transform data into meaningful insights.',
    primary_cta_text: 'Explore My Projects',
    primary_cta_link: '#projects',
    secondary_cta_text: 'Contact Me',
    secondary_cta_link: '#contact',
    resume_button_text: 'Download Resume',
    profile_image: ''
  });

  useEffect(() => {
    loadHero();
  }, []);

  const loadHero = async () => {
    try {
      setLoading(true);
      const res = await api.getHero();
      if (res.success && res.data) {
        setFormData({
          badge_text: res.data.badge_text || '',
          greeting: res.data.greeting || '',
          headline: res.data.headline || '',
          subheadline: res.data.subheadline || '',
          primary_cta_text: res.data.primary_cta_text || 'View Projects',
          primary_cta_link: res.data.primary_cta_link || '#projects',
          secondary_cta_text: res.data.secondary_cta_text || 'Contact Me',
          secondary_cta_link: res.data.secondary_cta_link || '#contact',
          resume_button_text: res.data.resume_button_text || 'Download Resume',
          profile_image: res.data.profile_image || ''
        });
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Failed to load hero content from backend.');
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
        setToastMessage('Profile image uploaded successfully.');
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
      const res = await api.updateHero(formData);
      if (res.success) {
        setToastMessage('Hero section updated successfully! Reflected on live portfolio.');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update hero section.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Hero Section">
        <Loader size="lg" text="Loading hero settings..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Hero Section Management"
      subtitle="Configure top-level banner, availability badge, headline, and calls to action."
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
        {/* Availability Badge & Greeting */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-6">
          <h2 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-portfolio-mocha" />
            Badge &amp; Headline
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Availability Badge Text
              </label>
              <input
                type="text"
                name="badge_text"
                value={formData.badge_text}
                onChange={handleChange}
                placeholder="e.g. Open to Internship & Full-Time Opportunities"
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-portfolio-mocha text-sm font-sans"
              />
              <span className="text-[11px] text-portfolio-taupe mt-1 block">
                Appears at the top of the hero with glowing pulse indicator.
              </span>
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Greeting
              </label>
              <input
                type="text"
                name="greeting"
                value={formData.greeting}
                onChange={handleChange}
                placeholder="e.g. Hello, I'm a Software Developer"
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-portfolio-mocha text-sm font-sans"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Main Headline *
            </label>
            <input
              type="text"
              name="headline"
              required
              value={formData.headline}
              onChange={handleChange}
              placeholder="Building Digital Experiences Through Code & Creativity."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-portfolio-mocha text-sm font-sans font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
              Short Professional Description
            </label>
            <textarea
              name="subheadline"
              rows={3}
              value={formData.subheadline}
              onChange={handleChange}
              placeholder="Passionate full-stack developer dedicated to crafting scalable web applications..."
              className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-portfolio-mocha text-sm font-sans"
            />
          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-6">
          <h2 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-portfolio-mocha" />
            Hero Action Buttons (CTAs)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Primary Button Label
              </label>
              <input
                type="text"
                name="primary_cta_text"
                value={formData.primary_cta_text}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Primary Button Link
              </label>
              <input
                type="text"
                name="primary_cta_link"
                value={formData.primary_cta_link}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Secondary Button Label
              </label>
              <input
                type="text"
                name="secondary_cta_text"
                value={formData.secondary_cta_text}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-2">
                Secondary Button Link
              </label>
              <input
                type="text"
                name="secondary_cta_link"
                value={formData.secondary_cta_link}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
              />
            </div>
          </div>
        </div>

        {/* Profile Image Attachment */}
        <div className="p-6 rounded-2xl bg-white border border-portfolio-beige shadow-card space-y-4">
          <h2 className="font-heading font-bold text-lg text-portfolio-espresso flex items-center gap-2">
            <Upload className="w-4 h-4 text-portfolio-mocha" />
            Hero Avatar / Profile Image
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {formData.profile_image ? (
              <img
                src={formData.profile_image}
                alt="Profile Preview"
                className="w-24 h-24 rounded-2xl object-cover border-2 border-portfolio-mocha shadow-sm"
              />
            ) : (
              <div className="w-24 h-24 rounded-2xl bg-portfolio-bg border border-portfolio-beige flex items-center justify-center text-portfolio-taupe font-mono text-xs">
                No Image
              </div>
            )}

            <div className="space-y-2">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-portfolio-bg hover:bg-portfolio-beige border border-portfolio-beige text-xs font-heading font-semibold text-portfolio-espresso transition-all">
                <Upload className="w-4 h-4" />
                <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>
              <span className="block text-xs text-portfolio-secondary">
                Max 5MB (JPG, PNG, WebP). Used as avatar in hero note.
              </span>
            </div>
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
            {submitting ? 'Saving Changes...' : 'Save Hero Settings'}
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
};
