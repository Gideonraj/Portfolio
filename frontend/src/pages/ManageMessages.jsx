import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AdminLayout } from '../components/AdminLayout';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import {
  MessageSquare,
  CheckCircle,
  Clock,
  Trash2,
  Mail,
  Eye,
  X,
  CornerDownRight,
  Filter
} from 'lucide-react';

export const ManageMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(''); // '' (all), 'unread', 'read'
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  useEffect(() => {
    loadMessages();
  }, [filter]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const res = await api.getMessages(filter);
      if (res.success && res.data?.messages) {
        setMessages(res.data.messages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (msg) => {
    const nextStatus = msg.status === 'unread' ? 'read' : 'unread';
    try {
      const res = await api.updateMessageStatus(msg.id, nextStatus);
      if (res.success) {
        setToastMessage(`Message marked as ${nextStatus}.`);
        loadMessages();
        if (selectedMessage && selectedMessage.id === msg.id) {
          setSelectedMessage({ ...selectedMessage, status: nextStatus });
        }
        setTimeout(() => setToastMessage(null), 2500);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const openMessage = async (msg) => {
    setSelectedMessage(msg);
    if (msg.status === 'unread') {
      try {
        await api.updateMessageStatus(msg.id, 'read');
        loadMessages();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await api.deleteMessage(id);
      if (res.success) {
        setToastMessage('Message deleted successfully.');
        setDeleteConfirmId(null);
        if (selectedMessage && selectedMessage.id === id) {
          setSelectedMessage(null);
        }
        loadMessages();
        setTimeout(() => setToastMessage(null), 2500);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <AdminLayout
      title="Contact Form Inquiries"
      subtitle="Review incoming messages, client inquiries, and collaboration requests."
    >
      {toastMessage && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-4 h-4 text-portfolio-taupe mr-1" />
        <button
          onClick={() => setFilter('')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
            filter === ''
              ? 'bg-portfolio-mocha text-portfolio-card'
              : 'bg-portfolio-card text-portfolio-secondary hover:text-portfolio-espresso'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
            filter === 'unread'
              ? 'bg-portfolio-mocha text-portfolio-card'
              : 'bg-portfolio-card text-portfolio-secondary hover:text-portfolio-espresso'
          }`}
        >
          Unread Only
        </button>
        <button
          onClick={() => setFilter('read')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
            filter === 'read'
              ? 'bg-portfolio-mocha text-portfolio-card'
              : 'bg-portfolio-card text-portfolio-secondary hover:text-portfolio-espresso'
          }`}
        >
          Read
        </button>
      </div>

      {loading ? (
        <Loader text="Loading inquiries..." />
      ) : messages.length === 0 ? (
        <div className="card-premium p-12 text-center bg-portfolio-card">
          <MessageSquare className="w-10 h-10 text-portfolio-taupe/40 mx-auto mb-3" />
          <p className="text-portfolio-secondary">No inquiries matching filter.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`card-premium p-5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                msg.status === 'unread'
                  ? 'bg-portfolio-card border-portfolio-mocha/40'
                  : 'bg-portfolio-card/60 opacity-80'
              }`}
            >
              <div className="flex-grow cursor-pointer" onClick={() => openMessage(msg)}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm text-portfolio-espresso">
                    {msg.name}
                  </span>
                  {msg.status === 'unread' && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-portfolio-mocha text-portfolio-card">
                      New
                    </span>
                  )}
                  <span className="text-xs text-portfolio-secondary hidden sm:inline">
                    • {msg.email}
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-portfolio-espresso line-clamp-1">
                  {msg.subject}
                </h4>

                <p className="text-xs text-portfolio-secondary line-clamp-2 mt-1">
                  {msg.message}
                </p>

                <span className="text-[11px] text-portfolio-taupe flex items-center gap-1 mt-2">
                  <Clock className="w-3 h-3" />
                  {msg.created_at}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openMessage(msg)}
                  icon={Eye}
                >
                  Read
                </Button>

                <button
                  onClick={() => toggleStatus(msg)}
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-portfolio-bg hover:bg-portfolio-beige text-portfolio-espresso border border-portfolio-beige"
                >
                  {msg.status === 'unread' ? 'Mark Read' : 'Mark Unread'}
                </button>

                <button
                  onClick={() => setDeleteConfirmId(msg.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  title="Delete message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MESSAGE DETAIL MODAL */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm">
          <div className="relative w-full max-w-xl bg-portfolio-card rounded-2xl shadow-elevated border border-portfolio-beige max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-portfolio-beige flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-lg text-portfolio-espresso">
                  {selectedMessage.subject}
                </h3>
                <span className="text-xs text-portfolio-secondary">
                  Received on {selectedMessage.created_at}
                </span>
              </div>
              <button onClick={() => setSelectedMessage(null)}>
                <X className="w-5 h-5 text-portfolio-secondary" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="p-4 rounded-xl bg-portfolio-bg border border-portfolio-beige flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-portfolio-taupe uppercase">From</p>
                  <p className="text-sm font-semibold text-portfolio-espresso">{selectedMessage.name}</p>
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                    className="text-xs text-portfolio-mocha hover:underline flex items-center gap-1 mt-0.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {selectedMessage.email}
                  </a>
                </div>

                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-portfolio-mocha text-portfolio-card text-xs font-semibold"
                >
                  <CornerDownRight className="w-3.5 h-3.5" />
                  Reply via Email
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold text-portfolio-taupe uppercase mb-2">Message Body</p>
                <div className="p-4 rounded-xl bg-portfolio-card border border-portfolio-beige text-sm text-portfolio-espresso whitespace-pre-wrap leading-relaxed">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="pt-4 border-t border-portfolio-beige flex justify-between items-center">
                <button
                  onClick={() => setDeleteConfirmId(selectedMessage.id)}
                  className="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Inquiry
                </button>

                <Button variant="ghost" onClick={() => setSelectedMessage(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-espresso/60 backdrop-blur-sm">
          <div className="card-premium p-6 max-w-sm w-full bg-portfolio-card text-center space-y-4">
            <h3 className="font-serif font-bold text-lg text-portfolio-espresso">Delete Message</h3>
            <p className="text-xs text-portfolio-secondary">Permanently remove this message from database?</p>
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
