import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import {
  User,
  Upload,
  FileDown,
  CheckCircle,
  AlertCircle,
  Save,
  MapPin,
  Mail
} from 'lucide-react';

export const ManageProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    tagline: '',
    about: '',
    profile_image: '',
    resume_path: '',
    email: '',
    github_url: '',
    linkedin_url: '',
    location: '',
    availability: 'Available for new opportunities'
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const res = await api.getProfile();
      if (res.success && res.data) {
        setProfile(res.data);
        setFormData({
          name: res.data.name || '',
          role: res.data.role || '',
          tagline: res.data.tagline || '',
          about: res.data.about || '',
          profile_image: res.data.profile_image || '',
          resume_path: res.data.resume_path || '',
          email: res.data.email || '',
          github_url: res.data.github_url || '',
          linkedin_url: res.data.linkedin_url || '',
          location: res.data.location || '',
          availability: res.data.availability || 'Available for new opportunities'
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const res = await api.uploadFile(file, 'profile');
      if (res.success && res.data?.url) {
        setFormData((prev) => ({ ...prev, profile_image: res.data.url }));
        setToastMessage('Profile photo uploaded successfully!');
        setTimeout(() => setToastMessage(null), 3000);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingResume(true);
      const res = await api.uploadFile(file, 'resume');
      if (res.success && res.data?.url) {
        setFormData((prev) => ({ ...prev, resume_path: res.data.url }));
        setToastMessage('Resume PDF uploaded successfully!');
        setTimeout(() => setToastMessage(null), 3000);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Resume upload failed.');
    } finally {
      setUploadingResume(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await api.updateProfile(formData);
      if (res.success) {
        setToastMessage('Profile configuration saved successfully!');
        loadProfile();
        setTimeout(() => setToastMessage(null), 3500);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to update profile.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Profile Management">
        <Loader text="Loading profile configuration..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Profile &amp; Biography Settings"
      subtitle="Customize headline, editorial about section, social handles, resume download, and availability."
    >
      {toastMessage && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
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
        {/* Basic Identity Box */}
        <div className="card-premium p-6 md:p-8 bg-portfolio-card space-y-6">
          <h3 className="font-serif font-bold text-lg text-portfolio-espresso border-b border-portfolio-beige/80 pb-3 flex items-center gap-2">
            <User className="w-5 h-5 text-portfolio-mocha" />
            General Identity &amp; Headline
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                Developer Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                Professional Role / Title *
              </label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
              Hero Tagline (Brief Statement)
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
              Full About / Biography
            </label>
            <textarea
              rows={5}
              value={formData.about}
              onChange={(e) => setFormData({ ...formData, about: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                Availability Status
              </label>
              <input
                type="text"
                value={formData.availability}
                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
            </div>
          </div>
        </div>

        {/* Media & Resume Files */}
        <div className="card-premium p-6 md:p-8 bg-portfolio-card space-y-6">
          <h3 className="font-serif font-bold text-lg text-portfolio-espresso border-b border-portfolio-beige/80 pb-3 flex items-center gap-2">
            <Upload className="w-5 h-5 text-portfolio-mocha" />
            Media &amp; Curriculum Vitae
          </h3>

          {/* Profile Photo */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
              Profile Photo URL
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={formData.profile_image}
                onChange={(e) => setFormData({ ...formData, profile_image: e.target.value })}
                placeholder="https://... or upload local image"
                className="flex-grow px-3.5 py-2 rounded-xl bg-portfolio-bg border border-portfolio-beige text-xs focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-portfolio-mocha text-portfolio-card rounded-xl hover:bg-portfolio-espresso transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>
            </div>
            {formData.profile_image && (
              <div className="mt-3 flex items-center gap-3">
                <img
                  src={formData.profile_image}
                  alt="Profile Preview"
                  className="w-14 h-14 rounded-xl object-cover border border-portfolio-beige shadow-sm"
                />
                <span className="text-xs text-portfolio-secondary">Current profile avatar</span>
              </div>
            )}
          </div>

          {/* Resume PDF */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
              Resume Document (PDF)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={formData.resume_path}
                onChange={(e) => setFormData({ ...formData, resume_path: e.target.value })}
                placeholder="/uploads/profile/resume_xxx.pdf or external link"
                className="flex-grow px-3.5 py-2 rounded-xl bg-portfolio-bg border border-portfolio-beige text-xs focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-portfolio-mocha text-portfolio-card rounded-xl hover:bg-portfolio-espresso transition-colors">
                <FileDown className="w-3.5 h-3.5" />
                <span>{uploadingResume ? 'Uploading...' : 'Upload PDF'}</span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleResumeUpload}
                  disabled={uploadingResume}
                  className="hidden"
                />
              </label>
            </div>
            {formData.resume_path && (
              <div className="mt-2">
                <a
                  href={formData.resume_path}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-portfolio-mocha hover:underline inline-flex items-center gap-1 font-medium"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  Preview current uploaded resume file
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Social & Contact Links */}
        <div className="card-premium p-6 md:p-8 bg-portfolio-card space-y-6">
          <h3 className="font-serif font-bold text-lg text-portfolio-espresso border-b border-portfolio-beige/80 pb-3 flex items-center gap-2">
            <Mail className="w-5 h-5 text-portfolio-mocha" />
            Contact &amp; Social Links
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                Public Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                GitHub Profile URL
              </label>
              <input
                type="url"
                value={formData.github_url}
                onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                LinkedIn Profile URL
              </label>
              <input
                type="url"
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={submitting}
            icon={Save}
            iconPosition="left"
          >
            Save Profile Settings
          </Button>
        </div>
      </form>
    </AdminLayout>
  );
};
