import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { Plus, Edit2, Trash2, X, CheckCircle, AlertCircle, Award, ExternalLink } from 'lucide-react';

export const ManageCertifications = () => {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    organization: '',
    issue_date: '',
    description: '',
    credential_url: ''
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    loadCerts();
  }, []);

  const loadCerts = async () => {
    try {
      setLoading(true);
      const res = await api.getCertifications();
      if (res.success) {
        setCertifications(res.data);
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
      organization: '',
      issue_date: '',
      description: '',
      credential_url: ''
    });
    setErrorMessage(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      title: item.title || '',
      organization: item.organization || '',
      issue_date: item.issue_date || '',
      description: item.description || '',
      credential_url: item.credential_url || ''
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
        const res = await api.updateCertification(currentId, formData);
        if (res.success) {
          setToastMessage('Certification updated!');
          setIsModalOpen(false);
          loadCerts();
        }
      } else {
        const res = await api.createCertification(formData);
        if (res.success) {
          setToastMessage('Certification added!');
          setIsModalOpen(false);
          loadCerts();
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
      const res = await api.deleteCertification(id);
      if (res.success) {
        setToastMessage('Certification deleted.');
        setDeleteConfirmId(null);
        loadCerts();
        setTimeout(() => setToastMessage(null), 3000);
      }
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <AdminLayout
      title="Certifications &amp; Badges"
      subtitle="Industry credentials and verified developer qualifications."
      actionButton={
        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add Certification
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
        <Loader text="Loading credentials..." />
      ) : certifications.length === 0 ? (
        <div className="card-premium p-12 text-center bg-portfolio-card">
          <p className="text-portfolio-secondary">No certifications logged.</p>
          <Button variant="primary" size="sm" icon={Plus} onClick={openCreateModal} className="mt-4">
            Add First Certification
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((item) => (
            <div
              key={item.id}
              className="card-premium p-6 bg-portfolio-card flex items-start justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-portfolio-mocha flex-shrink-0" />
                  <h3 className="font-serif font-bold text-base text-portfolio-espresso">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs font-medium text-portfolio-mocha mt-1">
                  {item.organization} {item.issue_date && `• ${item.issue_date}`}
                </p>
                {item.credential_url && (
                  <a
                    href={item.credential_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-portfolio-secondary hover:text-portfolio-mocha mt-2"
                  >
                    <span>Verification link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => openEditModal(item)}
                  className="p-1.5 text-portfolio-mocha hover:bg-portfolio-beige/70 rounded-lg"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(item.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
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
          <div className="relative w-full max-w-md bg-portfolio-card rounded-2xl shadow-elevated border border-portfolio-beige">
            <div className="px-6 py-4 border-b border-portfolio-beige/80 flex items-center justify-between">
              <h2 className="font-serif font-bold text-lg text-portfolio-espresso">
                {isEditing ? 'Edit Certification' : 'Add Certification'}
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
                  Certification Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. AWS Certified Solutions Architect"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Issuing Organization *
                </label>
                <input
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="e.g. Amazon Web Services"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Issue Date / Year
                </label>
                <input
                  type="text"
                  value={formData.issue_date}
                  onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                  placeholder="e.g. 2024"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Description / Topics Covered
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="e.g. GenAI-powered analytics, financial delinquency risk analysis, responsible AI"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-portfolio-bg border border-portfolio-beige text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-mocha/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                  Credential Verification URL
                </label>
                <input
                  type="url"
                  value={formData.credential_url}
                  onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })}
                  placeholder="https://..."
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
            <p className="text-xs text-portfolio-secondary">Remove this certification record?</p>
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
