import { useState, useEffect, useCallback } from 'react';
import { Check, Trash2, Loader2, RefreshCw, ShieldCheck, FileText } from 'lucide-react';
import api from '../services/api';

export default function AdminDashboard() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');

  const loadPending = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/syllabus/admin/pending');
      setPending(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load the moderation queue.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPending();
  }, [loadPending]);

  const approve = async (id) => {
    setBusyId(id);
    setError('');
    try {
      await api.put(`/syllabus/admin/approve/${id}`);
      setPending((items) => items.filter((s) => s.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to approve that submission.');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this submission permanently?')) return;
    setBusyId(id);
    setError('');
    try {
      await api.delete(`/syllabus/admin/${id}`);
      setPending((items) => items.filter((s) => s.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete that submission.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="text-indigo-600" /> Syllabus Moderation
            </h2>
            <p className="text-slate-600 mt-1">
              Review PDF submissions and approve them for the public library.
            </p>
          </div>
          <button
            onClick={loadPending}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-16 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-indigo-600" />
          </div>
        ) : pending.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
            <Check className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900">All caught up</h3>
            <p className="text-slate-600 mt-1">There are no pending syllabus submissions.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pending.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="bg-indigo-50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <FileText className="text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 truncate">{s.title}</h3>
                  <p className="text-sm text-slate-500">
                    {s.department} · {s.subject}
                    {s.uploadedBy ? ` · ${s.uploadedBy}` : ''}
                  </p>
                  {s.description && (
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">{s.description}</p>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => approve(s.id)}
                    disabled={busyId === s.id}
                    className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    {busyId === s.id ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    Approve
                  </button>
                  <button
                    onClick={() => remove(s.id)}
                    disabled={busyId === s.id}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
