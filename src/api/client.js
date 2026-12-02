import axios from 'axios';
import { tokenStore } from '@/utils/storage';

const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = tokenStore.getAccess();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let refreshing = null;

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const original = error.config;

    const isAuthCall = original?.url?.includes('/auth/');

    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !isAuthCall &&
      tokenStore.getRefresh()
    ) {
      original._retry = true;

      try {
        refreshing =
          refreshing ||
          axios
            .post(`${baseURL}/auth/refresh/`, {
              refresh: tokenStore.getRefresh(),
            })
            .finally(() => {
              refreshing = null;
            });

        const { data } = await refreshing;

        tokenStore.setTokens({
          access: data.access,
          refresh: data.refresh || tokenStore.getRefresh(),
        });

        original.headers.Authorization = `Bearer ${data.access}`;

        return api(original);

      } catch {
        tokenStore.clear();
        window.dispatchEvent(new Event('auth:logout'));
      }
    }

    return Promise.reject(error);
  }
);

export default api;