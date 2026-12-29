'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import toast from 'react-hot-toast';
import FormField from '@/components/auth/FormField/FormField';
import { useAuthenticate } from '@/hooks/useAuthenticate';
import { registerUser } from '@/services/auth';
import type { RegisterCredentials } from '@/types/auth';
import { registrationValidationSchema } from '@/utils/authValidation';
import { getErrorMessage } from '@/utils/getErrorMessage';
import styles from './RegistrationForm.module.css';

type RegistrationValues = RegisterCredentials & {
  confirmPassword: string;
};

export default function RegistrationForm() {
  const router = useRouter();
  const authenticate = useAuthenticate();

  const form = useForm<RegistrationValues>({
    mode: 'onTouched',
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
    resolver: yupResolver(registrationValidationSchema),
  });
  const { control, trigger } = form;
  const { isSubmitting, touchedFields } = form.formState;

  const password = useWatch({ control, name: 'password' });
  const isConfirmTouched = Boolean(touchedFields.confirmPassword);

  // Recheck the confirmation when the password it must match changes.
  useEffect(() => {
    if (isConfirmTouched) {
      void trigger('confirmPassword');
    }
  }, [isConfirmTouched, password, trigger]);

  const handleRegister = async ({
    name,
    email,
    password: newPassword,
  }: RegistrationValues) => {
    try {
      await authenticate(
        await registerUser({ name, email, password: newPassword }),
      );

      toast.success('Реєстрацію завершено успішно.');
      router.replace('/profile');
    } catch (error) {
      toast.error(
        getErrorMessage(error, 'Не вдалося зареєструвати користувача.'),
      );
    }
  };

  return (
    <FormProvider {...form}>
      <form
        className={styles.form}
        noValidate
        onSubmit={form.handleSubmit(handleRegister)}
      >
        <div className={styles.fields}>
          <FormField
            name="name"
            label="Name"
            placeholder="Name"
            autoComplete="name"
          />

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
            autoComplete="new-password"
            successMessage="Password is secure"
          />

          <FormField
            name="confirmPassword"
            label="Confirm password"
            type="password"
            placeholder="Confirm password"
            autoComplete="new-password"
          />
        </div>

        <button type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? 'Registering...' : 'Registration'}
        </button>

        <p className={styles.account}>
          Already have an account?{' '}
          <Link className={styles.link} href="/login">
            Log In
          </Link>
        </p>
      </form>
    </FormProvider>
  );
}
