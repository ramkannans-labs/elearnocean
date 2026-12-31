import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Loader2, Search, Download, CloudUpload } from 'lucide-react';

export const DEPARTMENTS = ['CSE', 'ECE', 'Mechanical', 'Civil', 'AI & DS', 'EEE', 'IT', 'Biotech', 'Chemical', 'Other'];

const formatSize = (mb) => {
  if (mb === null || mb === undefined || isNaN(Number(mb))) return '—';
  const n = Number(mb);
  return n >= 1024 ? `${(n / 1024).toFixed(1)} GB` : `${n.toFixed(1)} MB`;
};

export default function ResourceLibrary({ resourceService, title, subtitle, uploadPath }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await resourceService.getApproved();
      setItems(res.data || []);
    } catch (e) {
      setError('Failed to load resources. Please try again.');
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = items.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.title?.toLowerCase().includes(q) || r.subject?.toLowerCase().includes(q);
    const matchDept = !deptFilter || r.department === deptFilter;
    return matchSearch && matchDept;
  });

  const departments = [...new Set(items.map((r) => r.department).filter(Boolean))];

  const handleDownload = (item) => {
    const url = item.filePath ? (item.filePath.startsWith('http') ? item.filePath : `${item.filePath}`) : null;
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = item.title ? `${item.title}.pdf` : 'download.pdf';
    a.click();
  };

  return (
    <section className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">{title}</h2>
            <p className="text-slate-600">{subtitle}</p>
          </div>
          <div className="flex gap-3">
            <Link
              to={uploadPath}
              className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              <CloudUpload size={18} /> Upload
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8 flex flex-wrap gap-4 items-end">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search title or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none min-w-[180px]"
          >
            <option value="">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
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
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900">No resources found</h3>
            <p className="text-slate-600 mt-1">
              {items.length === 0
                ? 'No approved resources yet. Check back soon or upload the first one!'
                : 'Try adjusting your search or filters.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="p-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">Title</th>
                  <th className="p-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">Subject</th>
                  <th className="p-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">Department</th>
                  <th className="p-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">Size</th>
                  <th className="p-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">Uploaded by</th>
                  <th className="p-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="p-4 text-slate-900 font-medium">{r.title}</td>
                    <td className="p-4 text-slate-600">{r.subject || '—'}</td>
                    <td className="p-4 text-slate-600">{r.department || '—'}</td>
                    <td className="p-4 text-slate-600">{formatSize(r.fileSizeMb)}</td>
                    <td className="p-4 text-slate-600 text-sm">{r.uploadedBy || '—'}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleDownload(r)}
                        disabled={!r.filePath}
                        className="text-indigo-600 text-sm font-medium hover:underline flex items-center gap-1 disabled:text-slate-300 disabled:no-underline"
                      >
                        <Download size={14} /> Download PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <p className="mt-4 text-sm text-slate-500">
            Showing {filtered.length} of {items.length} resource(s). All documents are admin-approved PDFs.
          </p>
        )}
      </div>
    </section>
  );
}