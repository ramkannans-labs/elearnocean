import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import {
  User as UserIcon,
  Mail,
  Phone,
  Building2,
  GraduationCap,
  Github,
  Linkedin,
  FileText,
  Upload,
  Loader2,
  CheckCircle,
  AlertCircle,
  Save,
  LogOut,
} from 'lucide-react';

const DEPARTMENTS = ['CSE', 'ECE', 'Mechanical', 'Civil', 'AI & DS', 'EEE', 'IT', 'Biotech', 'Chemical', 'Other'];

const emptyForm = {
  fullName: '',
  headline: '',
  bio: '',
  collegeName: '',
  department: '',
  graduationYear: '',
  phoneNumber: '',
  linkedinUrl: '',
  githubUrl: '',
  resumeUrl: '',
};

export default function Profile() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!user?.email) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get(`/profile/${user.email}`);
        if (!cancelled && res.data) {
          setForm({
            fullName: res.data.fullName || '',
            headline: res.data.headline || '',
            bio: res.data.bio || '',
            collegeName: res.data.collegeName || '',
            department: res.data.department || '',
            graduationYear: res.data.graduationYear ?? '',
            phoneNumber: res.data.phoneNumber || '',
            linkedinUrl: res.data.linkedinUrl || '',
            githubUrl: res.data.githubUrl || '',
            resumeUrl: res.data.resumeUrl || '',
          });
        }
      } catch {
        // A 404 or empty profile just means the user hasn't filled it yet.
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [user?.email]);

  const handleResumeChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) {
      setResumeFile(null);
      return;
    }
    if (!f.name.toLowerCase().endsWith('.pdf')) {
      setMessage({ type: 'error', text: 'Only PDF files are allowed' });
      setResumeFile(null);
      return;
    }
    if (f.size > 20 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'File must be under 20MB' });
      setResumeFile(null);
      return;
    }
    setResumeFile(f);
    setMessage(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!user?.email) return;
    setSaving(true);
    setMessage(null);
    try {
      await api.post('/profile/update', {
        email: user.email,
        fullName: form.fullName,
        headline: form.headline,
        bio: form.bio,
        collegeName: form.collegeName,
        department: form.department,
        graduationYear: form.graduationYear,
        phoneNumber: form.phoneNumber,
        linkedinUrl: form.linkedinUrl,
        githubUrl: form.githubUrl,
        resumeUrl: form.resumeUrl,
      });
      setMessage({ type: 'success', text: 'Profile saved successfully!' });

      // Refresh profile data
      const res = await api.get(`/profile/${user.email}`);
      if (res.data) {
        setForm({
          fullName: res.data.fullName || '',
          headline: res.data.headline || '',
          bio: res.data.bio || '',
          collegeName: res.data.collegeName || '',
          department: res.data.department || '',
          graduationYear: res.data.graduationYear ?? '',
          phoneNumber: res.data.phoneNumber || '',
          linkedinUrl: res.data.linkedinUrl || '',
          githubUrl: res.data.githubUrl || '',
          resumeUrl: res.data.resumeUrl || '',
        });
      }
      setTimeout(() => setMessage(null), 5000);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to save profile. Try again.' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <section className="py-24 bg-slate-50 min-h-screen">
        <div className="max-w-md mx-auto text-center">
          <UserIcon className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Sign in required</h2>
          <p className="text-slate-600">Log in to view and edit your profile.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Your Profile</h2>
            <p className="text-slate-600 mt-1">Academic details and resume for placement matching.</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-slate-600 hover:text-red-600 text-sm font-medium px-3 py-2"
          >
            <LogOut size={16} /> Log out
          </button>
        </div>

        {message && (
          <div
            className={`mb-6 p-4 rounded-xl text-sm flex items-center gap-2 ${message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}
          >
            {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            {message.text}
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={form.fullName}
                  onChange={set('fullName')}
                  placeholder="e.g. Ram Kannan"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Headline</label>
              <input
                type="text"
                value={form.headline}
                onChange={set('headline')}
                placeholder="e.g. CSE Student | GATE 2027 Aspirant"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
            <textarea
              value={form.bio}
              onChange={set('bio')}
              rows={3}
              placeholder="A short introduction for recruiters and peers..."
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">College</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={form.collegeName}
                  onChange={set('collegeName')}
                  placeholder="e.g. Anna University"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
              <select
                value={form.department}
                onChange={set('department')}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              >
                <option value="">Select Department</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Graduation Year</label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="number"
                  min="1990"
                  max="2100"
                  value={form.graduationYear}
                  onChange={set('graduationYear')}
                  placeholder="e.g. 2027"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="tel"
                  value={form.phoneNumber}
                  onChange={set('phoneNumber')}
                  placeholder="e.g. +91 9876543210"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">LinkedIn URL</label>
              <div className="relative">
                <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="url"
                  value={form.linkedinUrl}
                  onChange={set('linkedinUrl')}
                  placeholder="https://linkedin.com/in/you"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">GitHub URL</label>
              <div className="relative">
                <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="url"
                  value={form.githubUrl}
                  onChange={set('githubUrl')}
                  placeholder="https://github.com/you"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* Resume upload */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Resume (PDF)</label>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-indigo-400 transition-colors relative">
              <input
                type="file"
                accept="application/pdf"
                onChange={handleResumeChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {resumeFile ? (
                <div className="flex items-center justify-center gap-3 text-slate-700">
                  <FileText className="w-8 h-8 text-indigo-600" />
                  <span className="font-medium">{resumeFile.name}</span>
                  <span className="text-sm text-slate-500">
                    ({Math.round(resumeFile.size / 1024)} KB) — saved on submit
                  </span>
                </div>
              ) : form.resumeUrl ? (
                <div className="flex flex-col items-center gap-2 text-slate-600">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                  <span className="text-sm">
                    Current resume: <strong>{form.resumeUrl.split('/').pop()}</strong>
                  </span>
                  <span className="text-sm text-slate-500">Click to replace it</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-500">
                  <Upload className="w-10 h-10" />
                  <span>Click to upload your resume</span>
                  <span className="text-sm">PDF only, max 20MB</span>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save size={18} />}
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </section>
  );
}