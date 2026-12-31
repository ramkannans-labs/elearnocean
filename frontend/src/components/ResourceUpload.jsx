import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { FileText, Upload, CheckCircle, AlertCircle, Loader2, X, CloudUpload } from 'lucide-react';

const DEPARTMENTS = ['CSE', 'ECE', 'Mechanical', 'Civil', 'AI & DS', 'EEE', 'IT', 'Biotech', 'Chemical', 'Other'];

const SUBJECTS = {
  CSE: ['Data Structures', 'Algorithms', 'Operating Systems', 'Database Systems', 'Computer Networks', 'Compiler Design', 'Software Engineering', 'Machine Learning', 'Artificial Intelligence', 'Computer Architecture'],
  ECE: ['Signals & Systems', 'Digital Electronics', 'Microprocessors', 'Communication Systems', 'Control Systems', 'VLSI Design', 'Embedded Systems', 'Electromagnetic Theory', 'Digital Signal Processing', 'Optical Communication'],
  Mechanical: ['Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Manufacturing Processes', 'Heat Transfer', 'Industrial Engineering', 'Strength of Materials', 'Theory of Machines', 'Mechatronics', 'Automobile Engineering'],
  Civil: ['Structural Analysis', 'Concrete Technology', 'Surveying', 'Geotechnical Engineering', 'Transportation Engineering', 'Environmental Engineering', 'Water Resources', 'Construction Management', 'Building Materials', 'Earthquake Engineering'],
  'AI & DS': ['Machine Learning', 'Deep Learning', 'Data Mining', 'Big Data Analytics', 'Natural Language Processing', 'Computer Vision', 'Reinforcement Learning', 'Statistical Learning', 'Data Visualization', 'AI Ethics'],
  EEE: ['Circuit Theory', 'Power Systems', 'Electrical Machines', 'Power Electronics', 'Control Systems', 'High Voltage Engineering', 'Renewable Energy', 'Electrical Drives', 'Instrumentation', 'Smart Grid'],
  IT: ['Web Technologies', 'Mobile Computing', 'Cloud Computing', 'Cybersecurity', 'Database Administration', 'System Administration', 'DevOps', 'IoT', 'Blockchain', 'Data Warehousing'],
  Biotech: ['Molecular Biology', 'Genetic Engineering', 'Bioprocess Engineering', 'Bioinformatics', 'Immunology', 'Pharmaceutical Biotechnology', 'Plant Biotechnology', 'Animal Biotechnology', 'Environmental Biotechnology', 'Nanobiotechnology'],
  Chemical: ['Chemical Process Calculations', 'Fluid Mechanics', 'Heat Transfer', 'Mass Transfer', 'Chemical Reaction Engineering', 'Process Control', 'Plant Design', 'Transport Phenomena', 'Biochemical Engineering', 'Environmental Engineering'],
  Other: ['General'],
};

export default function ResourceUpload({ resourceService, uploadDir, onSuccess, onClose }) {
  const [form, setForm] = useState({ title: '', subject: '', department: '', description: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!form.title || !form.subject || !form.department || !file) {
      setError('All fields including PDF file are required.');
      return;
    }
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are allowed.');
      return;
    }
    setLoading(true);
    try {
      const mockFileUrl = `/uploads/${uploadDir}/${Date.now()}_${file.name}`;
      const payload = {
        title: form.title,
        subject: form.subject,
        department: form.department,
        description: form.description,
        filePath: mockFileUrl,
        fileType: 'pdf',
        fileSizeMb: Math.round((file.size / 1024 / 1024) * 100) / 100,
        uploadedBy: user?.email || 'anonymous',
      };
      await resourceService.upload(payload);
      setSuccess(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
        else navigate('/');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) {
      setFile(f);
      if (!form.title) setForm({ ...form, title: f.name.replace('.pdf', '') });
    }
  };

  if (success) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-slate-900">Submitted!</h3>
        <p className="text-slate-600 mt-2">Your resource is pending admin approval.</p>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl ${onClose ? 'fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50' : ''}`}>
      <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
        <h3 className="text-xl font-bold text-slate-900">Upload Resource (PDF)</h3>
        {onClose && <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>}
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {error && <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg flex items-center gap-2"><AlertCircle size={20} />{error}</div>}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            placeholder="e.g., GATE 2027 CS Syllabus"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Department *</label>
            <select
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value, subject: '' })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              required
            >
              <option value="">Select Department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Subject *</label>
            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              required
            >
              <option value="">Select Subject</option>
              {(SUBJECTS[form.department] || []).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            placeholder="Brief description of what this document covers..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">PDF File *</label>
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-indigo-400 transition-colors relative">
            <input type="file" accept="application/pdf" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" required />
            {file ? (
              <div className="flex items-center justify-center gap-3 text-slate-700">
                <FileText className="w-8 h-8 text-indigo-600" />
                <span className="font-medium">{file.name}</span>
                <span className="text-sm text-slate-500">({Math.round(file.size / 1024)} KB)</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 text-slate-500">
                <CloudUpload className="w-10 h-10" />
                <span>Click or drag PDF file here</span>
                <span className="text-sm">Max 20MB. Only PDF allowed.</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          {onClose && (
            <button type="button" onClick={onClose} className="flex-1 px-5 py-3 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors">
              Cancel
            </button>
          )}
          <button type="submit" disabled={loading} className="flex-1 px-5 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <> <Upload size={18} /> Submit for Review</>}
          </button>
        </div>
      </form>
    </div>
  );
}