import { useCallback } from 'react';
import { setCredentials } from '@/redux/auth/authSlice';
import { useAppDispatch } from '@/redux/hooks';
import { fetchCurrentUser } from '@/services/auth';
import type { AuthResponse } from '@/types/auth';
import { removeToken, saveToken } from '@/utils/token';

// Sign-in and sign-up return only the name, email and token, so the full
// profile is loaded before the user is treated as logged in.
export function useAuthenticate() {
  const dispatch = useAppDispatch();

  return useCallback(
    async ({ token }: AuthResponse) => {
      saveToken(token);

      try {
        const user = await fetchCurrentUser();

        dispatch(setCredentials({ user, token }));
      } catch (error) {
        removeToken();
        throw error;
      }
    },
    [dispatch],
  );
}
