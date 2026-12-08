import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import {
  Share2,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  X,
  Save,
  Globe
} from 'lucide-react';
import { SocialIcon } from '../components/SocialIcons';

export const ManageSocialLinks = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    platform: '',
    url: '',
    icon: 'Globe',
    display_order: 0,
    is_active: 1
  });

  useEffect(() => {
    loadLinks();
  }, []);

  const loadLinks = async () => {
    try {
      setLoading(true);
      const res = await api.getSocialLinks();
      if (res.success && res.data) {
        setLinks(res.data);
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Failed to load social links from backend.');
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      platform: '',
      url: '',
      icon: 'Globe',
      display_order: links.length + 1,
      is_active: 1
    });
    setModalOpen(true);
  };

  const openEditModal = (link) => {
    setEditingId(link.id);
    setFormData({
      platform: link.platform,
      url: link.url,
      icon: link.icon || 'Globe',
      display_order: link.display_order,
      is_active: link.is_active
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setErrorMessage(null);
      setToastMessage(null);

      if (editingId) {
        await api.updateSocialLink(editingId, formData);
        setToastMessage('Social link updated successfully.');
      } else {
        await api.createSocialLink(formData);
        setToastMessage('Social link created successfully.');
      }

      setModalOpen(false);
      loadLinks();
    } catch (err) {
      setErrorMessage(err.message || 'Operation failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteSocialLink(id);
      setToastMessage('Social link removed successfully.');
      setDeleteConfirmId(null);
      loadLinks();
    } catch (err) {
      setErrorMessage(err.message || 'Failed to delete social link.');
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Social Links">
        <Loader size="lg" text="Loading social links..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Social Links Management"
      subtitle="Manage your public profiles on GitHub, LinkedIn, Twitter, Email, and developer networks."
      actionButton={
        <Button variant="primary" icon={Plus} onClick={openAddModal}>
          Add Social Link
        </Button>
      }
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

      {/* Social Links Table */}
      <div className="rounded-2xl bg-white border border-portfolio-beige shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm font-sans">
            <thead className="bg-portfolio-bg/80 border-b border-portfolio-beige text-xs uppercase font-heading text-portfolio-secondary">
              <tr>
                <th className="px-6 py-4">Platform</th>
                <th className="px-6 py-4">Target URL</th>
                <th className="px-6 py-4">Icon Name</th>
                <th className="px-6 py-4">Order</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-portfolio-beige">
              {links.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-portfolio-secondary">
                    No social links found. Click "Add Social Link" above to create one.
                  </td>
                </tr>
              ) : (
                links.map((link) => (
                  <tr key={link.id} className="hover:bg-portfolio-bg/40 transition-colors">
                    <td className="px-6 py-4 font-heading font-semibold text-portfolio-espresso flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-portfolio-bg text-portfolio-mocha">
                        <SocialIcon platform={link.platform} icon={link.icon} className="w-4 h-4" />
                      </div>
                      <span>{link.platform}</span>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-portfolio-secondary">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-portfolio-mocha inline-flex items-center gap-1.5"
                      >
                        <span className="truncate max-w-xs">{link.url}</span>
                        <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      </a>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-portfolio-taupe">
                      {link.icon || 'Globe'}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-portfolio-taupe">
                      {link.display_order}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(link)}
                          className="p-1.5 text-portfolio-secondary hover:text-portfolio-mocha hover:bg-portfolio-beige/60 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(link.id)}
                          className="p-1.5 text-portfolio-secondary hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-portfolio-espresso/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-elevated border border-portfolio-beige space-y-4">
            <h3 className="font-heading font-bold text-lg text-portfolio-espresso">
              Confirm Delete
            </h3>
            <p className="text-xs text-portfolio-secondary leading-relaxed font-sans">
              Are you sure you want to delete this social link? This will instantly remove it from the public portfolio.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={() => setDeleteConfirmId(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => handleDelete(deleteConfirmId)}
              >
                Delete Link
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-portfolio-espresso/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-elevated border border-portfolio-beige space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-portfolio-beige">
              <h3 className="font-heading font-bold text-lg text-portfolio-espresso">
                {editingId ? 'Edit Social Link' : 'Add New Social Link'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 text-portfolio-secondary hover:text-portfolio-espresso rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-1.5">
                  Platform Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  placeholder="e.g. GitHub, LinkedIn, Twitter, Email"
                  className="w-full px-4 py-2 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-1.5">
                  Target URL *
                </label>
                <input
                  type="text"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://github.com/your-handle or mailto:you@example.com"
                  className="w-full px-4 py-2 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-1.5">
                    Icon Identifier
                  </label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="Github, Linkedin, Mail, Twitter, Globe"
                    className="w-full px-4 py-2 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-semibold text-portfolio-espresso uppercase tracking-wider mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 rounded-xl border border-portfolio-beige bg-portfolio-bg/50 focus:bg-white text-sm font-mono text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-portfolio-beige">
                <Button variant="outline" type="button" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit" disabled={submitting} icon={Save}>
                  {submitting ? 'Saving...' : 'Save Link'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
