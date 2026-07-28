import axios from 'axios';

export const TOKEN_KEY = 'secure_escrow_access_token';
export const REFRESH_TOKEN_KEY = 'secure_escrow_refresh_token';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (typeof window !== 'undefined') {
          const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
          if (refreshToken) {
            // Attempt token refresh
            const { data } = await axios.post('/api/auth/refresh', { refreshToken });
            if (data?.accessToken) {
              localStorage.setItem(TOKEN_KEY, data.accessToken);
              originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
              return apiClient(originalRequest);
            }
          }
          // If refresh fails or no refresh token exists, clear session & redirect
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(REFRESH_TOKEN_KEY);
          if (window.location.pathname !== '/login') {
            const currentPath = window.location.pathname + window.location.search;
            window.location.href = `/login?returnTo=${encodeURIComponent(currentPath)}`;
          }
        }
      } catch {
        if (typeof window !== 'undefined') {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(REFRESH_TOKEN_KEY);
        }
      }
    }

    const customError = {
      message: error.response?.data?.message || error.message || 'An unexpected error occurred',
      status: error.response?.status,
      data: error.response?.data,
    };
    return Promise.reject(customError);
  }
);
