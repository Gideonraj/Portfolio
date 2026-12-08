import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { Plus, Edit2, Trash2, X, CheckCircle, AlertCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Frontend',
    icon: 'Code',
    proficiency: '',
    display_order: 0
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const iconOptions = [
    'Code', 'FileCode', 'Layers', 'Palette', 'Brush', 'Server',
    'Cpu', 'Boxes', 'Database', 'Table', 'Zap', 'ShieldCheck',
    'GitBranch', 'Terminal', 'HardDrive', 'Send', 'Webhook', 'Globe'
  ];

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      setLoading(true);
      const res = await api.getSkills();
      if (res.success && res.data?.all) {
        setSkills(res.data.all);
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
      name: '',
      category: 'Frontend',
      icon: 'Code',
      proficiency: '',
      display_order: skills.length + 1
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (skill) => {
    setIsEditing(true);
    setCurrentId(skill.id);
    setFormData({
      name: skill.name || '',
      category: skill.category || 'Frontend',
      icon: skill.icon || 'Code',
      proficiency: skill.proficiency !== null && skill.proficiency !== undefined ? skill.proficiency : '',
      display_order: skill.display_order || 0
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const payload = {
      ...formData,
      proficiency: formData.proficiency === '' ? null : parseInt(formData.proficiency)
    };

    try {
      if (isEditing) {
        const res = await api.updateSkill(currentId, payload);
        if (res.success) {
          setToastMessage('Skill updated successfully!');
          setIsModalOpen(false);
          loadSkills();
        }
      } else {
        const res = await api.createSkill(payload);
        if (res.success) {
          setToastMessage('Skill registered successfully!');
          setIsModalOpen(false);
          loadSkills();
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
      const res = await api.deleteSkill(id);
      if (res.success) {
        setToastMessage('Skill deleted.');
        setDeleteConfirmId(null);
        loadSkills();
        setTimeout(() => setToastMessage(null), 3000);
      }
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <AdminLayout
      title="Technical Skills &amp; Stack"
      subtitle="Organize competencies across frontend, backend, databases, and developer tooling."
      actionButton={
        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add Skill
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
        <Loader text="Loading technical skills..." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill) => {
            const Icon = LucideIcons[skill.icon] || LucideIcons.Code;
            return (
              <div
                key={skill.id}
                className="card-premium p-4 bg-portfolio-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-lg bg-portfolio-beige/50 text-portfolio-mocha">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-portfolio-taupe bg-portfolio-bg px-2 py-0.5 rounded">
                      {skill.category}
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold text-portfolio-espresso mt-3">
                    {skill.name}
                  </h4>

                  {skill.proficiency !== null && skill.proficiency !== undefined && (
                    <div className="mt-2 text-xs text-portfolio-secondary">
                      <span>Proficiency: </span>
                      <span className="font-semibold text-portfolio-mocha">
                        {skill.proficiency}%
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-portfolio-beige/60 flex items-center justify-between text-xs text-portfolio-taupe">
                  <span>Order: {skill.display_order}</span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => openEditModal(skill)}
                      className="p-1.5 text-portfolio-mocha hover:bg-portfolio-beige/70 rounded"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(skill.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-portfolio-card rounded-2xl shadow-elevated border border-portfolio-beige max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-portfolio-beige/80 flex items-center justify-between">
              <h2 className="font-serif font-bold text-lg text-portfolio-espresso">
                {isEditing ? 'Edit Skill' : 'Add New Skill'}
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

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. React.js & Hooks"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="Tools">Tools</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Icon
                </label>
                <select
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                >
                  {iconOptions.map((ic) => (
                    <option key={ic} value={ic}>{ic}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Proficiency (Optional %: 0 - 100)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.proficiency}
                  onChange={(e) => setFormData({ ...formData, proficiency: e.target.value })}
                  placeholder="Leave empty or enter 0-100"
                  className="w-full px-3.5 py-2 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={formData.display_order}
                  onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div className="pt-3 border-t border-portfolio-beige flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" isLoading={submitting}>
                  Save Skill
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
              Are you sure you want to delete this skill entry?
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
