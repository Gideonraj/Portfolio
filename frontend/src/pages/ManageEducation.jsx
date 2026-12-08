import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { Plus, Edit2, Trash2, X, CheckCircle, AlertCircle, GraduationCap } from 'lucide-react';

export const ManageEducation = () => {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    institution: '',
    degree: '',
    field: '',
    start_year: '',
    end_year: '',
    description: ''
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    loadEducation();
  }, []);

  const loadEducation = async () => {
    try {
      setLoading(true);
      const res = await api.getEducation();
      if (res.success) {
        setEducation(res.data);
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
      institution: '',
      degree: '',
      field: '',
      start_year: '',
      end_year: '',
      description: ''
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      institution: item.institution || '',
      degree: item.degree || '',
      field: item.field || '',
      start_year: item.start_year || '',
      end_year: item.end_year || '',
      description: item.description || ''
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
        const res = await api.updateEducation(currentId, formData);
        if (res.success) {
          setToastMessage('Education entry updated!');
          setIsModalOpen(false);
          loadEducation();
        }
      } else {
        const res = await api.createEducation(formData);
        if (res.success) {
          setToastMessage('Education entry added!');
          setIsModalOpen(false);
          loadEducation();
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
      const res = await api.deleteEducation(id);
      if (res.success) {
        setToastMessage('Education entry deleted.');
        setDeleteConfirmId(null);
        loadEducation();
        setTimeout(() => setToastMessage(null), 3000);
      }
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <AdminLayout
      title="Education &amp; Academics"
      subtitle="Manage university degrees, coursework, and honors."
      actionButton={
        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add Education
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
        <Loader text="Loading education entries..." />
      ) : education.length === 0 ? (
        <div className="card-premium p-12 text-center bg-portfolio-card">
          <p className="text-portfolio-secondary">No education entries found.</p>
          <Button variant="primary" size="sm" icon={Plus} onClick={openCreateModal} className="mt-4">
            Add Degree / School
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {education.map((item) => (
            <div
              key={item.id}
              className="card-premium p-6 bg-portfolio-card flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-serif font-bold text-lg text-portfolio-espresso">
                  {item.degree} in {item.field}
                </h3>
                <p className="text-sm font-medium text-portfolio-mocha">
                  {item.institution} • {item.start_year} – {item.end_year}
                </p>
                {item.description && (
                  <p className="text-xs text-portfolio-secondary mt-1.5 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => openEditModal(item)}
                  className="p-2 text-portfolio-mocha hover:bg-portfolio-beige/70 rounded-lg"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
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
          <div className="relative w-full max-w-lg bg-portfolio-card rounded-2xl shadow-elevated border border-portfolio-beige max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-portfolio-beige/80 flex items-center justify-between">
              <h2 className="font-serif font-bold text-lg text-portfolio-espresso">
                {isEditing ? 'Edit Education' : 'Add Education Entry'}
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
                  Institution / University *
                </label>
                <input
                  type="text"
                  required
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder="e.g. Stanford University"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Degree *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    placeholder="e.g. Bachelor of Technology"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Field of Study *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.field}
                    onChange={(e) => setFormData({ ...formData, field: e.target.value })}
                    placeholder="e.g. Computer Science & Eng."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    Start Year
                  </label>
                  <input
                    type="text"
                    value={formData.start_year}
                    onChange={(e) => setFormData({ ...formData, start_year: e.target.value })}
                    placeholder="2017"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                    End Year
                  </label>
                  <input
                    type="text"
                    value={formData.end_year}
                    onChange={(e) => setFormData({ ...formData, end_year: e.target.value })}
                    placeholder="2021"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Description / Honors
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Graduation GPA, academic awards, specialized coursework..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div className="pt-3 border-t border-portfolio-beige flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button type="submit" variant="primary" isLoading={submitting}>Save</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm">
          <div className="card-premium p-6 max-w-sm w-full bg-portfolio-card text-center space-y-4">
            <h3 className="font-serif font-bold text-lg text-portfolio-espresso">Confirm Delete</h3>
            <p className="text-xs text-portfolio-secondary">Permanently delete this education entry?</p>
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
