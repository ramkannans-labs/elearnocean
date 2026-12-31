import { useState, useEffect } from 'react';
import api from '../services/api';
import { FileText, Download, ShieldAlert, CloudUpload, Loader2, Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PAGE_SIZES = [10, 25, 50, 100];

const syllabusColumns = [
  { key: 'title', label: 'Title' },
  { key: 'subject', label: 'Subject' },
  { key: 'department', label: 'Department' },
  { key: 'fileSizeMb', label: 'Size' },
];

export default function SyllabusBrowser() {
  const [syllabi, setSyllabi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    loadSyllabi();
  }, []);

  async function loadSyllabi() {
    setLoading(true);
    try {
      const res = await api.get('/syllabus');
      setSyllabi(res.data || []);
    } catch (e) {
      setError('Failed to load syllabi');
      setSyllabi([]);
    } finally {
      setLoading(false);
      setPage(1);
    }
  }

  const filtered = syllabi.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.subject.toLowerCase().includes(search.toLowerCase());
    const matchDept = !deptFilter || s.department === deptFilter;
    return matchSearch && matchDept;
  });

  const departments = [...new Set(syllabi.map((s) => s.department))];

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    setPage(1);
  }, [search, deptFilter, pageSize]);

  if (loading) return (
  <div className="text-center py-10"><Loader2 className="w-8 h-8 animate-spin mx-auto text-ocean-600" /></div>
);

  return (
    <section className="py-16 bg-deep-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
          <div>
            <h2 className="heading-lg font-display text-deep-900 mb-2">Syllabus &amp; Curriculum</h2>
            <p className="body-base text-deep-600">Download approved academic syllabi by department and subject.</p>
          </div>
          <div className="flex gap-3 md:items-start">
            <Link to="/syllabus/upload" className="bg-ocean-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-ocean-700 transition-colors flex items-center gap-2 shadow-sm shadow-ocean-200">
              <CloudUpload size={18} /> Upload Syllabus
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-2xl border border-deep-100 shadow-card mb-8 flex flex-wrap gap-4 items-end">
          <div className="relative flex-1 min-w-[200px]">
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

        {/* Table */}
        <div className="overflow-x-auto bg-white rounded-2xl border border-deep-100 shadow-card">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-deep-200">
                {syllabusColumns.map((col) => (
                  <th key={col.key} className="pb-4 pl-4 caption font-display text-deep-500 uppercase tracking-wider">{col.label}</th>
                ))}
                <th className="pb-4 pl-4 caption font-display text-deep-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-deep-500">No syllabi found.</td>
                </tr>
              ) : (
                paginated.map((s) => (
                  <tr key={s.id} className="border-b border-deep-100 last:border-0 hover:bg-deep-50 transition-colors">
                    <td className="py-4 pl-4 text-deep-900 font-medium">{s.title}</td>
                    <td className="py-4 pl-4 body-base text-deep-600">{s.subject}</td>
                    <td className="py-4 pl-4 body-base text-deep-600">{s.department}</td>
                    <td className="py-4 pl-4 caption text-deep-600">{s.fileSizeMb ?? '—'}</td>
                    <td className="py-4 pl-4">
                      <button
                        onClick={() => {
                          if (!s.filePath) {
                            alert('No PDF file is associated with this syllabus.');
                            return;
                          }
                          const url = `${api.defaults.baseURL}/syllabus/${s.id}/download`;
                          window.open(url, '_blank');
                        }}
                        className="text-ocean-600 text-sm font-medium hover:underline flex items-center gap-1 disabled:text-deep-300 disabled:no-underline"
                      >
                        <Download size={14} /> Download PDF
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="caption text-deep-600">
              Showing <b>{((currentPage - 1) * pageSize) + 1}</b> to <b>{Math.min(currentPage * pageSize, filtered.length)}</b> of <b>{filtered.length}</b> syllabus(es)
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
        )}

        {filtered.length > 0 && (
          <p className="mt-4 caption text-deep-500">
            All documents are admin-approved PDFs.
          </p>
        )}
      </div>
    </section>
  );
}
