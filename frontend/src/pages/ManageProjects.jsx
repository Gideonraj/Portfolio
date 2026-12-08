import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import {
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  Upload,
  X,
  CheckCircle,
  AlertCircle,
  Eye,
  Star
} from 'lucide-react';

export const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Form fields
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    long_description: '',
    image: '',
    tech_stack: '',
    github_url: '',
    live_url: '',
    category: 'Full Stack',
    featured: 0,
    display_order: 0
  });

  // Delete confirmation modal state
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const res = await api.getProjects();
      if (res.success) {
        setProjects(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({
      title: '',
      slug: '',
      description: '',
      long_description: '',
      image: '',
      tech_stack: '',
      github_url: '',
      live_url: '',
      category: 'Full Stack',
      featured: 0,
      display_order: projects.length + 1
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (proj) => {
    setIsEditing(true);
    setCurrentId(proj.id);
    setFormData({
      title: proj.title || '',
      slug: proj.slug || '',
      description: proj.description || '',
      long_description: proj.long_description || '',
      image: proj.image || '',
      tech_stack: proj.tech_stack || '',
      github_url: proj.github_url || '',
      live_url: proj.live_url || '',
      category: proj.category || 'Full Stack',
      featured: proj.featured || 0,
      display_order: proj.display_order || 0
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const res = await api.uploadFile(file, 'project');
      if (res.success && res.data?.url) {
        setFormData((prev) => ({ ...prev, image: res.data.url }));
        setToastMessage('Project image uploaded successfully!');
        setTimeout(() => setToastMessage(null), 3000);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      if (isEditing) {
        const res = await api.updateProject(currentId, formData);
        if (res.success) {
          setToastMessage('Project updated successfully!');
          setIsModalOpen(false);
          loadProjects();
        }
      } else {
        const res = await api.createProject(formData);
        if (res.success) {
          setToastMessage('Project created successfully!');
          setIsModalOpen(false);
          loadProjects();
        }
      }
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      setErrorMessage(err.message || 'Operation failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await api.deleteProject(id);
      if (res.success) {
        setToastMessage('Project deleted successfully.');
        setDeleteConfirmId(null);
        loadProjects();
        setTimeout(() => setToastMessage(null), 3500);
      }
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <AdminLayout
      title="Project Showcase Management"
      subtitle="Add, edit, reorder, and configure full-stack projects displayed on your portfolio."
      actionButton={
        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add New Project
        </Button>
      }
    >
      {/* Toast alert */}
      {toastMessage && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {loading ? (
        <Loader text="Loading project roster..." />
      ) : projects.length === 0 ? (
        <div className="card-premium p-12 text-center bg-portfolio-card">
          <p className="text-portfolio-secondary">No projects registered yet.</p>
          <Button variant="primary" size="sm" icon={Plus} onClick={openCreateModal} className="mt-4">
            Add Your First Project
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="card-premium overflow-hidden bg-portfolio-card flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative aspect-video w-full bg-portfolio-beige/40 overflow-hidden">
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-wider text-portfolio-taupe font-semibold">
                      No Image Thumbnail
                    </div>
                  )}

                  <div className="absolute top-2 left-2 flex gap-1.5">
                    <span className="px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider bg-portfolio-card/90 text-portfolio-mocha rounded shadow-sm">
                      {proj.category}
                    </span>
                    {proj.featured === 1 && (
                      <span className="px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider bg-portfolio-mocha text-portfolio-card rounded shadow-sm flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-serif font-bold text-lg text-portfolio-espresso line-clamp-1">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-portfolio-secondary line-clamp-2 mt-2 leading-relaxed">
                    {proj.description}
                  </p>

                  {proj.tech_stack && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {proj.tech_stack.split(',').slice(0, 3).map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-[10px] bg-portfolio-beige/50 text-portfolio-mocha rounded font-medium"
                        >
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-5 pt-0 border-t border-portfolio-beige/50 mt-4 flex items-center justify-between">
                <span className="text-xs text-portfolio-taupe">Order: {proj.display_order}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(proj)}
                    className="p-2 text-portfolio-mocha hover:bg-portfolio-beige/70 rounded-lg transition-colors"
                    title="Edit project"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setDeleteConfirmId(proj.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-portfolio-card rounded-2xl shadow-elevated border border-portfolio-beige max-h-[92vh] overflow-y-auto">
            <div className="sticky top-0 bg-portfolio-card px-6 py-4 border-b border-portfolio-beige/80 flex items-center justify-between z-10">
              <h2 className="font-serif font-bold text-xl text-portfolio-espresso">
                {isEditing ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg text-portfolio-secondary hover:text-portfolio-espresso"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Aura Retail Cloud"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  >
                    <option value="Full Stack">Full Stack</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Mobile / API">Mobile / API</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                  Short Summary *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="One or two sentences describing the core utility and technical scope..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                  Detailed Long Description (Modal View)
                </label>
                <textarea
                  rows={4}
                  value={formData.long_description}
                  onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
                  placeholder="Elaborate on architecture, problems solved, scaling considerations..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              {/* Image Upload Area */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                  Project Thumbnail Image
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://images.unsplash.com/... or upload below"
                    className="flex-grow px-3.5 py-2 rounded-xl bg-portfolio-bg border border-portfolio-beige text-xs focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-portfolio-mocha text-portfolio-card rounded-xl hover:bg-portfolio-espresso transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                  Technologies (Comma Separated)
                </label>
                <input
                  type="text"
                  value={formData.tech_stack}
                  onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value })}
                  placeholder="React, Core PHP, MySQL, Tailwind CSS"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={formData.github_url}
                    onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                    placeholder="https://github.com/username/repo"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={formData.live_url}
                    onChange={(e) => setFormData({ ...formData, live_url: e.target.value })}
                    placeholder="https://project-demo.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured === 1}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked ? 1 : 0 })}
                    className="w-4 h-4 rounded text-portfolio-mocha focus:ring-portfolio-mocha"
                  />
                  <label htmlFor="featured" className="text-xs font-medium text-portfolio-espresso cursor-pointer">
                    Mark as Featured on Homepage
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-portfolio-espresso mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-portfolio-beige/80 flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={submitting}>
                  {isEditing ? 'Save Changes' : 'Create Project'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm animate-fadeIn">
          <div className="card-premium p-6 max-w-sm w-full bg-portfolio-card text-center space-y-4">
            <h3 className="font-serif font-bold text-lg text-portfolio-espresso">
              Confirm Project Deletion
            </h3>
            <p className="text-xs text-portfolio-secondary">
              Are you sure you want to permanently delete this project? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Button variant="ghost" onClick={() => setDeleteConfirmId(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => handleDelete(deleteConfirmId)}>
                Delete Permanently
              </Button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
