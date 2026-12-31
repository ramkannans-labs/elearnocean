import { useState, useEffect } from 'react';
import api from '../services/api';
import { FileText, Download, ShieldAlert, CloudUpload, Loader2, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const syllabusColumns = [
  { key: 'title', label: 'Title' },
  { key: 'subject', label: 'Subject' },
  { key: 'department', label: 'Department' },
  { key: 'fileSizeMb', label: 'Size (MB)' },
];

export default function SyllabusBrowser() {
  const [syllabi, setSyllabi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');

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

  if (loading) return <div className="text-center py-10"><Loader2 className="w-8 h-8 animate-spin mx-auto text-indigo-600" /></div>;

  return (
    <section className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Syllabus &amp; Curriculum</h2>
            <p className="text-slate-600">Download approved academic syllabi by department and subject.</p>
          </div>
          <div className="flex gap-3 md:items-start">
            <Link to="/syllabus/upload" className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2">
              <CloudUpload size={18} /> Upload Syllabus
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

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                {syllabusColumns.map((col) => (
                  <th key={col.key} className="pb-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">{col.label}</th>
                ))}
                <th className="pb-4 text-sm font-semibold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">No syllabi found.</td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="py-4 text-slate-900 font-medium">{s.title}</td>
                    <td className="py-4 text-slate-600">{s.subject}</td>
                    <td className="py-4 text-slate-600">{s.department}</td>
                    <td className="py-4 text-slate-600">{s.fileSizeMb ?? '—'}</td>
                    <td className="py-4">
                      <button
                        onClick={() => {
                          if (!s.filePath) {
                            alert('No PDF file is associated with this syllabus.');
                            return;
                          }
                          const url = s.filePath.startsWith('http') ? s.filePath : `${api.defaults.baseURL.replace('/api', '')}${s.filePath}`;
                          window.open(url, '_blank');
                        }}
                        className="text-indigo-600 text-sm font-medium hover:underline flex items-center gap-1"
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

        {filtered.length > 0 && (
          <p className="mt-4 text-sm text-slate-500">
            Showing {filtered.length} of {syllabi.length} syllabus(es). All documents are admin-approved PDFs.
          </p>
        )}
      </div>
    </section>
  );
}
