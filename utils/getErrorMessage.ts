import axios from 'axios';

type ApiErrorResponse = {
  message?: string;
};

export function getErrorMessage(error: unknown, fallback: string): string {
  const message = axios.isAxiosError<ApiErrorResponse>(error)
    ? error.response?.data?.message
    : undefined;

  return message || fallback;
}
