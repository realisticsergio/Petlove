'use client';

import { useState, type InputHTMLAttributes } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import Icon from '@/components/common/Icon/Icon';
import styles from './FormField.module.css';

type FormFieldProps = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'date';
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'name' | 'type' | 'onChange' | 'onBlur'
>;

export default function FormField({
  name,
  label,
  type = 'text',
  ...inputProps
}: FormFieldProps) {
  const { control, formState, getFieldState, register } = useFormContext();
  const value: unknown = useWatch({ control, name });
  const { error, isTouched } = getFieldState(name, formState);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isPassword = type === 'password';
  const hasError = Boolean(error);
  const isValid =
    (isTouched || formState.isSubmitted) && !hasError && Boolean(value);

  const inputType = isPassword && isPasswordVisible ? 'text' : type;
  const showStatusIcon = !isPassword && type !== 'date';

  return (
    <div className={styles.field}>
      <label className="visually-hidden" htmlFor={name}>
        {label}
      </label>

      <div
        className={`${styles.control} ${
          hasError ? styles.error : ''
        } ${isValid ? styles.valid : ''}`}
      >
        <input
          {...inputProps}
          {...register(name)}
          id={name}
          type={inputType}
          className={styles.input}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : undefined}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.passwordButton}
            aria-label={
              isPasswordVisible ? 'Приховати пароль' : 'Показати пароль'
            }
            onClick={() => setIsPasswordVisible((current) => !current)}
          >
            <Icon
              name={isPasswordVisible ? 'eye' : 'eye-off'}
              size={22}
              strokeWidth={1.5}
            />
          </button>
        )}

        {showStatusIcon && hasError && (
          <Icon
            name="x"
            className={`${styles.statusIcon} ${styles.errorIcon}`}
            size={18}
            strokeWidth={1.5}
          />
        )}

        {showStatusIcon && isValid && (
          <Icon
            name="check"
            className={`${styles.statusIcon} ${styles.validIcon}`}
            size={18}
            strokeWidth={1.5}
          />
        )}
      </div>

      {hasError && (
        <p id={`${name}-error`} className={styles.message}>
          {error?.message}
        </p>
      )}
    </div>
  );
}
