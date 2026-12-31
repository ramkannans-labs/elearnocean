import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('elo_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem('elo_user', JSON.stringify(user));
      } catch {
        /* storage unavailable — session-only login */
      }
    } else {
      try {
        localStorage.removeItem('elo_user');
      } catch {
        /* ignore */
      }
    }
  }, [user]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  // Registration sends an OTP; backend returns the created (unverified) user
  const sendOtp = (email) => api.post('/auth/send-otp', { email });
  const verifyOtp = (email, otp) => api.post('/auth/login/otp', { email, otp });
  const register = (email, password) => api.post('/auth/register', { email, password });
  const googleLogin = (email) => api.post('/auth/login/google', { email });

  const value = { user, login, logout, sendOtp, verifyOtp, register, googleLogin };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
