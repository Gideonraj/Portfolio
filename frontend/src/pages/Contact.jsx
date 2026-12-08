import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { Mail, Send, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../components/SocialIcons';

export const Contact = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api.getProfile()
      .then(res => setProfile(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(null);
    setError(null);
    setErrors({});

    try {
      const res = await api.submitMessage(formData);
      if (res.success) {
        setSuccess(res.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      setError(err.message || 'Error transmitting your message.');
      if (err.errors) setErrors(err.errors);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#222831] flex items-center justify-center font-sans">
        <Loader text="Loading Contact..." />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 dark-technical-grid-accent text-white min-h-screen relative z-10 overflow-hidden">
      {/* Subtle yellow ambient accent glows */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(255, 211, 105, 0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(255, 211, 105, 0.06) 0%, transparent 70%)' }}
      />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            badge="Direct Inquiries"
            title="Have an opportunity or an idea?"
            subtitle="Open to internships &amp; full-time opportunities."
            theme="dark"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
            
            {/* Contact Details Card in Secondary Dark #393E46 */}
            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#393E46] text-white border border-[#4E5561] shadow-elevated space-y-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFD369] bg-[#222831] px-3 py-1 rounded-full border border-[#4E5561] inline-block mb-2">
                  Direct Inquiries
                </span>
                <h3 className="font-heading font-black text-2xl text-white">
                  Gideon Raj
                </h3>
                <p className="text-xs text-[#D5D8DC] mt-1 font-sans">
                  Software Developer | Web &amp; Mobile Applications
                </p>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#D5D8DC] block">Direct Email</span>
                  <a
                    href={`mailto:${profile?.email || 'gideongideon909@gmail.com'}`}
                    className="block text-base font-heading font-bold text-white hover:text-[#FFD369] mt-1 transition-colors"
                  >
                    {profile?.email || 'gideongideon909@gmail.com'}
                  </a>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#D5D8DC] block">Location</span>
                  <p className="text-sm font-semibold text-white mt-1 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#FFD369]" />
                    <span>{profile?.location || 'Hyderabad, India'}</span>
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#4E5561]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#D5D8DC] block mb-3">Connect</span>
                <div className="flex gap-3">
                  {profile?.github_url && (
                    <a
                      href={profile.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 bg-[#222831] rounded-2xl border border-[#4E5561] text-[#FFD369] hover:text-[#222831] hover:bg-[#FFD369] transition-all hover:scale-105"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {profile?.linkedin_url && (
                    <a
                      href={profile.linkedin_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 bg-[#222831] rounded-2xl border border-[#4E5561] text-[#FFD369] hover:text-[#222831] hover:bg-[#FFD369] transition-all hover:scale-105"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form in Secondary Dark #393E46 */}
            <div className="lg:col-span-7 p-8 md:p-10 rounded-3xl bg-[#393E46] text-white border border-[#4E5561] shadow-elevated">
              <form onSubmit={handleSubmit} className="space-y-4">
                {success && (
                  <div className="p-4 rounded-2xl bg-[#222831] border border-[#FFD369] text-[#FFD369] text-sm font-sans flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#FFD369] flex-shrink-0" />
                    <span>{success}</span>
                  </div>
                )}

                {error && (
                  <div className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500 text-rose-200 text-sm font-sans flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-heading font-black uppercase tracking-wider text-white mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-2xl border border-[#4E5561] bg-[#222831] text-white placeholder-[#88929E] focus:outline-none focus:ring-2 focus:ring-[#FFD369] focus:border-[#FFD369] text-sm font-sans"
                  />
                  {errors.name && <span className="text-[11px] text-rose-400 mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label className="block text-xs font-heading font-black uppercase tracking-wider text-white mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 rounded-2xl border border-[#4E5561] bg-[#222831] text-white placeholder-[#88929E] focus:outline-none focus:ring-2 focus:ring-[#FFD369] focus:border-[#FFD369] text-sm font-sans"
                  />
                  {errors.email && <span className="text-[11px] text-rose-400 mt-1 block">{errors.email}</span>}
                </div>

                <div>
                  <label className="block text-xs font-heading font-black uppercase tracking-wider text-white mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Internship / Role Discussion / Project Inquiry"
                    className="w-full px-4 py-3 rounded-2xl border border-[#4E5561] bg-[#222831] text-white placeholder-[#88929E] focus:outline-none focus:ring-2 focus:ring-[#FFD369] focus:border-[#FFD369] text-sm font-sans"
                  />
                  {errors.subject && <span className="text-[11px] text-rose-400 mt-1 block">{errors.subject}</span>}
                </div>

                <div>
                  <label className="block text-xs font-heading font-black uppercase tracking-wider text-white mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your opportunity, project or team..."
                    className="w-full px-4 py-3 rounded-2xl border border-[#4E5561] bg-[#222831] text-white placeholder-[#88929E] focus:outline-none focus:ring-2 focus:ring-[#FFD369] focus:border-[#FFD369] text-sm font-sans"
                  />
                  {errors.message && <span className="text-[11px] text-rose-400 mt-1 block">{errors.message}</span>}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={Send}
                  iconPosition="right"
                  className="w-full justify-center cursor-pointer shadow-md"
                  disabled={submitting}
                >
                  {submitting ? 'Transmitting Message...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
