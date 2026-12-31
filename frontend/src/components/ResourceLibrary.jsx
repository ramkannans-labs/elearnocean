import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Loader2, Search, Download, CloudUpload, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../services/api';

export const DEPARTMENTS = ['CSE', 'ECE', 'Mechanical', 'Civil', 'AI & DS', 'EEE', 'IT', 'Biotech', 'Chemical', 'Other'];

const PAGE_SIZES = [10, 25, 50, 100];

const formatSize = (mb) => {
  if (mb === null || mb === undefined || isNaN(Number(mb))) return '—';
  const n = Number(mb);
  return n >= 1024 ? `${(n / 1024).toFixed(1)} GB` : `${n.toFixed(1)} MB`;
};

export default function ResourceLibrary({ resourceService, title, subtitle, uploadPath, downloadBase = 'ebooks' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
      setPage(1);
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

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [search, deptFilter, pageSize]);

  const handleDownload = (item) => {
    if (!item.id) return;
    const url = `${api.defaults.baseURL}/${downloadBase}/${item.id}/download`;
    window.open(url, '_blank');
  };

  return (
    <section className="py-16 bg-deep-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
          <div>
            <h2 className="heading-lg font-display text-deep-900 mb-2">{title}</h2>
            <p className="body-base text-deep-600">{subtitle}</p>
          </div>
          <div className="flex gap-3">
            <Link
              to={uploadPath}
              className="bg-ocean-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-ocean-700 transition-colors flex items-center gap-2 shadow-sm shadow-ocean-200"
            >
              <CloudUpload size={18} /> Upload
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-2xl border border-deep-100 shadow-card mb-8 flex flex-wrap gap-4 items-end">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-deep-400" />
            <input
              type="text"
              placeholder="Search title or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-deep-50 border border-deep-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent outline-none text-base"
            />
          </div>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="pl-4 pr-10 py-3 bg-deep-50 border border-deep-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent outline-none min-w-[180px]"
          >
            <option value="">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <div className="flex items-center gap-2">
            <span className="caption text-deep-600">Show</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="pl-2 pr-6 py-2 bg-deep-50 border border-deep-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent outline-none text-sm"
            >
              {PAGE_SIZES.map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
            <span className="caption text-deep-600">per page</span>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-16 text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-ocean-600" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-deep-100 shadow-card p-12 text-center">
            <FileText className="w-12 h-12 text-deep-300 mx-auto mb-4" />
            <h3 className="heading-sm font-display text-deep-900">No resources found</h3>
            <p className="body-base text-deep-600 mt-1">
              {items.length === 0
                ? 'No approved resources yet. Check back soon or upload the first one!'
                : 'Try adjusting your search or filters.'}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto bg-white rounded-2xl border border-deep-100 shadow-card">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-deep-200">
                    <th className="p-4 caption font-display text-deep-500 uppercase tracking-wider">Title</th>
                    <th className="p-4 caption font-display text-deep-500 uppercase tracking-wider">Subject</th>
                    <th className="p-4 caption font-display text-deep-500 uppercase tracking-wider">Department</th>
                    <th className="p-4 caption font-display text-deep-500 uppercase tracking-wider">Size</th>
                    <th className="p-4 caption font-display text-deep-500 uppercase tracking-wider">Uploaded by</th>
                    <th className="p-4 caption font-display text-deep-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((r) => (
                    <tr key={r.id} className="border-b border-deep-100 last:border-0 hover:bg-deep-50 transition-colors">
                      <td className="p-4 text-deep-900 font-medium">{r.title}</td>
                      <td className="p-4 body-base text-deep-600">{r.subject || '—'}</td>
                      <td className="p-4 body-base text-deep-600">{r.department || '—'}</td>
                      <td className="p-4 body-base text-deep-600">{formatSize(r.fileSizeMb)}</td>
                      <td className="p-4 caption text-deep-600">{r.uploadedBy || '—'}</td>
                      <td className="p-4">
                        <button
                          onClick={() => handleDownload(r)}
                          disabled={!r.filePath}
                          className="text-ocean-600 text-sm font-medium hover:underline flex items-center gap-1 disabled:text-deep-300 disabled:no-underline"
                        >
                          <Download size={14} /> Download PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="caption text-deep-600">
                Showing <b>{((currentPage - 1) * pageSize) + 1}</b> to <b>{Math.min(currentPage * pageSize, filtered.length)}</b> of <b>{filtered.length}</b> resource(s)
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl border border-deep-200 bg-white text-sm font-medium text-deep-600 hover:bg-deep-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <span className="caption font-medium text-deep-600 bg-deep-100 px-3 py-1.5 rounded-xl border border-deep-200">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-xl border border-deep-200 bg-white text-sm font-medium text-deep-600 hover:bg-deep-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <p className="mt-4 caption text-deep-500 text-right">
              All documents are admin-approved PDFs.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
