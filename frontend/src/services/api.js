import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const courseService = {
  getAll: () => api.get('/courses'),
  getById: (id) => api.get(`/courses/${id}`),
};

export const departmentService = {
  getAll: () => api.get('/departments'),
};

export const authService = {
  sendOtp: (email) => api.post('/auth/send-otp', { email }),
  verifyOtp: (email, otp) => api.post('/auth/login/otp', { email, otp }),
  register: (email, password) => api.post('/auth/register', { email, password }),
  googleLogin: (email) => api.post('/auth/login/google', { email }),
  getCurrentUser: () => api.get('/auth/me'),
};

export const syllabusService = {
  getApproved: () => api.get('/syllabus'),
  getPending: () => api.get('/syllabus/admin/pending'),
  upload: (payload) => api.post('/syllabus/upload', payload),
  approve: (id) => api.put(`/syllabus/admin/approve/${id}`),
  delete: (id) => api.delete(`/syllabus/admin/${id}`),
};

export const ebookService = {
  getApproved: () => api.get('/ebooks'),
  getPending: () => api.get('/ebooks/admin/pending'),
  upload: (payload) => api.post('/ebooks/upload', payload),
  approve: (id) => api.put(`/ebooks/admin/approve/${id}`),
  delete: (id) => api.delete(`/ebooks/admin/${id}`),
};

export const placementService = {
  getApproved: () => api.get('/placements'),
  getPending: () => api.get('/placements/admin/pending'),
  upload: (payload) => api.post('/placements/upload', payload),
  approve: (id) => api.put(`/placements/admin/approve/${id}`),
  delete: (id) => api.delete(`/placements/admin/${id}`),
};

export const schoolService = {
  getApproved: () => api.get('/schools'),
  getPending: () => api.get('/schools/admin/pending'),
  upload: (payload) => api.post('/schools/upload', payload),
  approve: (id) => api.put(`/schools/admin/approve/${id}`),
  delete: (id) => api.delete(`/schools/admin/${id}`),
};

export const gateQuestionService = {
  getAll: () => api.get('/gate'),
  getApproved: () => api.get('/gate'),
  getBySubject: (subject) => api.get(`/gate/subject/${subject}`),
  getPending: () => api.get('/gate/pending'),
  approve: (id) => api.put(`/gate/admin/approve/${id}`),
  submit: (payload) => api.post('/gate', payload),
  delete: (id) => api.delete(`/gate/${id}`),
};

export const userProfileService = {
  getByEmail: (email) => api.get(`/profile/${email}`),
  update: (profile) => api.post('/profile/update', profile),
};

export default api;
