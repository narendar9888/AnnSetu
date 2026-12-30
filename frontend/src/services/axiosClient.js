import axios from 'axios';
import { ENV } from '@/config/env';

export const axiosClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('annsetu_auth');
    if (raw) {
      const parsed = JSON.parse(raw);
      const token = parsed?.state?.token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
  } catch {
    // Ignore storage parse failure
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error?.response?.status || 0;
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Network error while communicating with AnnSetu API';
    const err = new Error(message);
    err.status = status;
    const hasApiJson = Boolean(error?.response?.data && typeof error.response.data === 'object' && 'success' in error.response.data);
    err.isNetworkUnavailable =
      !error?.response || status === 502 || status === 504 || (!hasApiJson && (status === 403 || status === 500));
    return Promise.reject(err);
  }
);
