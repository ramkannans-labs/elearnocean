import { useState, useEffect } from 'react';
import { FileText, Users, Trophy, List, Clock, Search, AlertCircle, CheckCircle, Upload } from 'lucide-react';

const INITIAL_REQUESTS = [
  { id: '1', title: 'GATE CS 2027 Syllabus - Latest', department: 'CSE', requestedBy: 'alice_cs', votes: 24, status: 'open', createdAt: '2026-12-28' },
  { id: '2', title: 'Operating Systems Notes - Galvin', department: 'CSE', requestedBy: 'bob_ee', votes: 18, status: 'open', createdAt: '2026-12-26' },
  { id: '3', title: 'Computer Networks - Kurose PDF', department: 'CSE', requestedBy: 'carol_it', votes: 15, status: 'fulfilled', createdAt: '2026-12-24' },
  { id: '4', title: 'Digital Signal Processing Notes', department: 'ECE', requestedBy: 'dave_ece', votes: 12, status: 'open', createdAt: '2026-12-22' },
  { id: '5', title: 'Fluid Mechanics Textbook', department: 'Mechanical', requestedBy: 'eve_me', votes: 9, status: 'open', createdAt: '2026-12-20' },
  { id: '6', title: 'Resumes that Got Placed', department: 'CSE', requestedBy: 'frank_it', votes: 31, status: 'open', createdAt: '2026-12-18' },
  { id: '7', title: 'Class 12 Physics NCERT', department: 'Other', requestedBy: 'grace_school', votes: 7, status: 'fulfilled', createdAt: '2026-12-15' },
];

const CONTRIBUTORS = [
  { name: 'Alice Chen', department: 'CSE', uploads: 42, rank: 1 },
  { name: 'Bob Rivera', department: 'ECE', uploads: 31, rank: 2 },
  { name: 'Carol Davis', department: 'IT', uploads: 28, rank: 3 },
  { name: 'David Kim', department: 'CSE', uploads: 24, rank: 4 },
  { name: 'Eve Sharma', department: 'Mechanical', uploads: 22, rank: 5 },
  { name: 'Frank Wu', department: 'CSE', uploads: 19, rank: 6 },
  { name: 'Grace Okafor', department: 'Other', uploads: 15, rank: 7 },
  { name: 'Henry Ford', department: 'Civil', uploads: 12, rank: 8 },
];

export default function CommunityHub() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [newRequest, setNewRequest] = useState('');
  const [newDept, setNewDept] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const departments = [...new Set(requests.map((r) => r.department))];

  const filtered = requests.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    r.department.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newRequest || !newDept) return;
    setLoading(true);
    setTimeout(() => {
      setRequests([
        { id: String(Date.now()), title: newRequest, department: newDept, requestedBy: 'you', votes: 0, status: 'open', createdAt: 'today' },
        ...requests,
      ]);
      setNewRequest('');
      setNewDept('');
      setLoading(false);
    }, 600);
  };

  const handleUpvote = (id) => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, votes: r.votes + 1 } : r)));
  };

  return (
    <section className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-4">
            <Users size={16} /> Community Hub
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Request Latest Files & Resources</h1>
          <p className="text-slate-600">
            Can't find a syllabus, eBook, or placement resource? Request it here. The community votes on what's needed most, and contributors upload approved files.
          </p>
        </div>

        {/* Request Form */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-10">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Submit a New Request</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={newRequest}
                onChange={(e) => setNewRequest(e.target.value)}
                placeholder="e.g., Operating Systems notes PDF"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>
            <select
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
              className="pl-4 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            >
              <option value="">Select department</option>
              {['CSE', 'ECE', 'Mechanical', 'Civil', 'AI & DS', 'EEE', 'IT', 'Biotech', 'Chemical', 'Other'].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <button type="submit" disabled={loading || !newRequest || !newDept} className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2">
              {loading ? <Clock className="w-4 h-4 animate-spin" /> : <Upload size={16} />} Submit Request
            </button>
          </form>
        </div>

        {/* Requests Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Community Requests</h3>
              <p className="text-sm text-slate-500">{filtered.length} request(s)</p>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search requests..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-slate-100 bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Request</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Dept</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Requested By</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Votes</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">No requests found.</td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{r.title}</div>
                        <div className="text-xs text-slate-500">{r.createdAt}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{r.department}</td>
                      <td className="px-6 py-4 text-slate-600 text-sm">{r.requestedBy}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-indigo-600">{r.votes}</span>
                          <span className="text-xs text-slate-400">votes</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            r.status === 'open' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleUpvote(r.id)}
                          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1"
                        >
                          <List size={16} /> Vote
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Top Contributors</h3>
            <span className="text-sm text-slate-500">Based on approved uploads</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left divide-y divide-slate-50">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Rank</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Contributor</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase">Dept</th>
                  <th className="px-6 py-3 text-sm font-semibold text-slate-500 uppercase text-right">Uploads</th>
                </tr>
              </thead>
              <tbody>
                {CONTRIBUTORS.map((c) => (
                  <tr key={c.name} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className={`text-lg font-bold ${c.rank <= 3 ? 'text-indigo-600' : 'text-slate-500'}`}>
                        #{c.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-900 font-medium">{c.name}</td>
                    <td className="px-6 py-4 text-slate-600">{c.department}</td>
                    <td className="px-6 py-4 text-right font-mono text-slate-700">{c.uploads}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
