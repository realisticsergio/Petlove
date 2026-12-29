import axios from 'axios';
import { getToken } from '@/utils/token';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'https://petlove.b.goit.study/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  if (typeof window === 'undefined') {
    return config;
  }

  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Calls the handler when the server rejects the saved token. Sign-in and
// sign-out are skipped: their 401 responses are handled where they are called.
export function onUnauthorized(handler: () => void): () => void {
  const interceptorId = api.interceptors.response.use(
    undefined,
    (error: unknown) => {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 401 &&
        error.config?.headers.Authorization &&
        !['/users/signin', '/users/signout'].includes(error.config.url ?? '')
      ) {
        handler();
      }

      return Promise.reject(error);
    },
  );

  return () => api.interceptors.response.eject(interceptorId);
}
