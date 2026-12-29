'use client';

import { Provider } from 'react-redux';
import axios from 'axios';
import { useEffect, useState, type ReactNode } from 'react';
import toast from 'react-hot-toast';
import Loader from '@/components/common/Loader/Loader';
import TopLayerToaster from '@/components/common/TopLayerToaster/TopLayerToaster';
import { expireSession, setCredentials } from '@/redux/auth/authSlice';
import { useAppDispatch } from '@/redux/hooks';
import { store } from '@/redux/store';
import { onUnauthorized } from '@/services/api';
import { fetchCurrentUser } from '@/services/auth';
import { getToken, removeToken } from '@/utils/token';

type AppProvidersProps = {
  children: ReactNode;
};

function AuthBootstrap({ children }: AppProvidersProps) {
  const dispatch = useAppDispatch();
  const [isReady, setIsReady] = useState(false);

  useEffect(
    () =>
      onUnauthorized(() => {
        removeToken();
        dispatch(expireSession());
        toast.error('Сесію завершено. Увійдіть знову.', {
          id: 'session-expired',
        });
      }),
    [dispatch],
  );

  useEffect(() => {
    let isActive = true;

    const restoreSession = async () => {
      const token = getToken();

      if (!token) {
        if (isActive) {
          setIsReady(true);
        }

        return;
      }

      try {
        const user = await fetchCurrentUser();

        if (isActive) {
          dispatch(
            setCredentials({
              user,
              token,
            }),
          );
        }
      } catch (error) {
        // A rejected token is handled by onUnauthorized. On network or server
        // errors the token is kept, so a reload can restore the session.
        const isRejected =
          axios.isAxiosError(error) && error.response?.status === 401;

        if (isActive && !isRejected) {
          toast.error('Не вдалося відновити сесію. Оновіть сторінку.');
        }
      } finally {
        if (isActive) {
          setIsReady(true);
        }
      }
    };

    restoreSession();

    return () => {
      isActive = false;
    };
  }, [dispatch]);

  if (!isReady) {
    return <Loader fullScreen label="Відновлення сесії" />;
  }

  return children;
}

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <AuthBootstrap>{children}</AuthBootstrap>

      <TopLayerToaster />
    </Provider>
  );
}
