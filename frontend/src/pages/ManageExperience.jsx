import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { Plus, Edit2, Trash2, X, CheckCircle, AlertCircle, Building, Clock } from 'lucide-react';

export const ManageExperience = () => {
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    organization: '',
    position: '',
    type: 'Virtual Training / Industry Simulation',
    technologies: '',
    start_date: '',
    end_date: '',
    description: '',
    currently_working: 0,
    display_order: 0
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    loadExperience();
  }, []);

  const loadExperience = async () => {
    try {
      setLoading(true);
      const res = await api.getExperience();
      if (res.success) {
        setExperience(res.data);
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
      organization: '',
      position: '',
      type: 'Virtual Training / Industry Simulation',
      technologies: '',
      start_date: '',
      end_date: '',
      description: '',
      currently_working: 0,
      display_order: experience.length + 1
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      organization: item.organization || '',
      position: item.position || '',
      type: item.type || 'Virtual Training / Industry Simulation',
      technologies: item.technologies || '',
      start_date: item.start_date || '',
      end_date: item.end_date || '',
      description: item.description || '',
      currently_working: item.currently_working || 0,
      display_order: item.display_order || 0
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      if (isEditing) {
        const res = await api.updateExperience(currentId, formData);
        if (res.success) {
          setToastMessage('Experience updated successfully!');
          setIsModalOpen(false);
          loadExperience();
        }
      } else {
        const res = await api.createExperience(formData);
        if (res.success) {
          setToastMessage('Experience added successfully!');
          setIsModalOpen(false);
          loadExperience();
        }
      }
      setTimeout(() => setToastMessage(null), 3000);
    } catch (err) {
      setErrorMessage(err.message || 'Operation failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await api.deleteExperience(id);
      if (res.success) {
        setToastMessage('Experience entry deleted.');
        setDeleteConfirmId(null);
        loadExperience();
        setTimeout(() => setToastMessage(null), 3000);
      }
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <AdminLayout
      title="Work Experience &amp; Career"
      subtitle="Document leadership roles, software engineering responsibilities, and achievements."
      actionButton={
        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add Experience
        </Button>
      }
    >
      {toastMessage && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {loading ? (
        <Loader text="Loading career timeline..." />
      ) : experience.length === 0 ? (
        <div className="card-premium p-12 text-center bg-portfolio-card">
          <p className="text-portfolio-secondary">No experience logged yet.</p>
          <Button variant="primary" size="sm" icon={Plus} onClick={openCreateModal} className="mt-4">
            Add First Entry
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {experience.map((item) => (
            <div
              key={item.id}
              className="card-premium p-6 bg-portfolio-card flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-serif font-bold text-lg text-portfolio-espresso">
                    {item.position}
                  </h3>
                  {item.currently_working === 1 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-portfolio-mocha text-portfolio-card">
                      Current
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-portfolio-mocha flex items-center gap-1.5 mt-1">
                  <Building className="w-4 h-4 text-portfolio-taupe" />
                  {item.organization} • {item.start_date} – {item.currently_working ? 'Present' : (item.end_date || 'Present')}
                </p>

                {item.description && (
                  <p className="text-xs text-portfolio-secondary mt-2 line-clamp-2 max-w-3xl leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => openEditModal(item)}
                  className="p-2 text-portfolio-mocha hover:bg-portfolio-beige/70 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm">
          <div className="relative w-full max-w-xl bg-portfolio-card rounded-2xl shadow-elevated border border-portfolio-beige max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-portfolio-beige/80 flex items-center justify-between">
              <h2 className="font-serif font-bold text-lg text-portfolio-espresso">
                {isEditing ? 'Edit Experience' : 'Add Experience Entry'}
              </h2>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="w-5 h-5 text-portfolio-secondary" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-800 text-xs rounded-xl">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Position / Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="e.g. Lead Full-Stack Developer"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Organization / Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. Apex Systems"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Experience / Simulation Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  >
                    <option value="Virtual Training / Industry Simulation">Virtual Training / Industry Simulation</option>
                    <option value="Job Simulation">Job Simulation</option>
                    <option value="Internship">Internship</option>
                    <option value="Professional">Professional</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Technologies / Skills Used
                  </label>
                  <input
                    type="text"
                    value={formData.technologies}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                    placeholder="e.g. Python, EDA, GenAI, Tableau"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Start Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    placeholder="e.g. Jan 2023"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    End Date
                  </label>
                  <input
                    type="text"
                    disabled={formData.currently_working === 1}
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    placeholder="e.g. Dec 2024 or Present"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20 disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="currently_working"
                  checked={formData.currently_working === 1}
                  onChange={(e) => setFormData({ ...formData, currently_working: e.target.checked ? 1 : 0 })}
                  className="w-4 h-4 rounded text-portfolio-mocha focus:ring-portfolio-mocha"
                />
                <label htmlFor="currently_working" className="text-xs font-medium text-portfolio-espresso cursor-pointer">
                  Currently employed here
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Description &amp; Key Responsibilities
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Key engineering contributions, tech stack used, metrics improved..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div className="pt-3 border-t border-portfolio-beige flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={submitting}>
                  Save Entry
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm">
          <div className="card-premium p-6 max-w-sm w-full bg-portfolio-card text-center space-y-4">
            <h3 className="font-serif font-bold text-lg text-portfolio-espresso">
              Confirm Delete
            </h3>
            <p className="text-xs text-portfolio-secondary">
              Are you sure you want to remove this experience record?
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="ghost" onClick={() => setDeleteConfirmId(null)}>Cancel</Button>
              <Button variant="danger" onClick={() => handleDelete(deleteConfirmId)}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
