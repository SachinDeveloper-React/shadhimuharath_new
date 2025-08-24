import axios, { AxiosError } from 'axios';
import { BASE_URL } from './config';
import { deleteToken, getToken } from '@app/widget';
import { useAuthStore } from '@app/stores';

export const ApiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

ApiClient.interceptors.request.use(
  async config => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error),
);

// 🔁 Response interceptor to handle global errors
ApiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    if (error.code === 'ERR_CANCELED') {
      console.warn('Request canceled:', error.message);
      return Promise.reject(error);
    }

    if (error.response) {
      // Example: Handle 401 Unauthorized
      if (error.response.status === 401) {
        // handle token refresh or logout
        await deleteToken();
        useAuthStore.getState().logout();
        console.error('Unauthorized - maybe redirect to login');
      }

      // Log other API errors
      console.error('API Error:', error.response.status, error.response.data);
    }

    return Promise.reject(error);
  },
);
