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

export const userProfileService = {
  getByEmail: (email) => api.get(`/profile/${email}`),
  update: (profile) => api.post('/profile/update', profile),
};

export default api;
