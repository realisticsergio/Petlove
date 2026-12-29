'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import FormField from '@/components/auth/FormField/FormField';
import { useAuthenticate } from '@/hooks/useAuthenticate';
import { loginUser } from '@/services/auth';
import type { LoginCredentials } from '@/types/auth';
import { loginValidationSchema } from '@/utils/authValidation';
import { getErrorMessage } from '@/utils/getErrorMessage';
import styles from './LoginForm.module.css';

export default function LoginForm() {
  const router = useRouter();
  const authenticate = useAuthenticate();

  const form = useForm<LoginCredentials>({
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
    resolver: yupResolver(loginValidationSchema),
  });
  const { isSubmitting } = form.formState;

  const handleLogin = async (values: LoginCredentials) => {
    try {
      await authenticate(await loginUser(values));

      toast.success('Вхід виконано успішно.');
      router.replace('/profile');
    } catch (error) {
      toast.error(
        getErrorMessage(error, 'Не вдалося увійти. Перевірте введені дані.'),
      );
    }
  };

  return (
    <FormProvider {...form}>
      <form
        className={styles.form}
        noValidate
        onSubmit={form.handleSubmit(handleLogin)}
      >
        <div className={styles.fields}>
          <FormField
            name="email"
            label="Email"
            type="email"
            placeholder="Email"
            autoComplete="email"
          />

          <FormField
            name="password"
            label="Password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Log In'}
        </button>

        <p className={styles.account}>
          Don&apos;t have an account?{' '}
          <Link className={styles.link} href="/register">
            Register
          </Link>
        </p>
      </form>
    </FormProvider>
  );
}
