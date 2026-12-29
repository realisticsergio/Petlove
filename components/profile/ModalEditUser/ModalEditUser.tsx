'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import {
  FormProvider,
  useForm,
  useWatch,
  type Resolver,
} from 'react-hook-form';
import toast from 'react-hot-toast';
import FormField from '@/components/auth/FormField/FormField';
import Icon from '@/components/common/Icon/Icon';
import Modal from '@/components/common/Modal/Modal';
import { updateUser } from '@/redux/auth/authSlice';
import { useAppDispatch } from '@/redux/hooks';
import { editCurrentUser } from '@/services/auth';
import type { EditUserValues, User } from '@/types/auth';
import { editUserValidationSchema } from '@/utils/authValidation';
import { getErrorMessage } from '@/utils/getErrorMessage';
import styles from './ModalEditUser.module.css';

type ModalEditUserProps = {
  user: User;
  onClose: () => void;
};

export default function ModalEditUser({ user, onClose }: ModalEditUserProps) {
  const dispatch = useAppDispatch();

  const form = useForm<EditUserValues>({
    mode: 'onTouched',
    defaultValues: {
      name: user.name ?? '',
      email: user.email ?? '',
      phone: user.phone ?? '',
      avatar: user.avatar ?? '',
    },
    resolver: yupResolver(editUserValidationSchema) as Resolver<EditUserValues>,
  });
  const { isSubmitting } = form.formState;
  const avatar = useWatch({ control: form.control, name: 'avatar' });

  const handleSave = async (values: EditUserValues) => {
    try {
      const updatedUser = await editCurrentUser(values);

      onClose();
      dispatch(updateUser(updatedUser));
      toast.success('Дані профілю оновлено.');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Не вдалося оновити дані профілю.'));
    }
  };

  return (
    <Modal isOpen onClose={onClose} ariaLabel="Edit user information">
      <div className={styles.wrapper}>
        <h2 className={styles.title}>Edit information</h2>

        <FormProvider {...form}>
          <form
            className={styles.form}
            noValidate
            onSubmit={form.handleSubmit(handleSave)}
          >
            <div className={styles.avatarWrapper}>
              {avatar ? (
                <img
                  className={styles.avatar}
                  src={avatar}
                  alt="Avatar preview"
                  width={86}
                  height={86}
                />
              ) : (
                <Icon name="circle-user-round" size={64} strokeWidth={1.4} />
              )}
            </div>

            <div className={styles.fields}>
              <FormField
                name="avatar"
                label="Avatar URL"
                type="url"
                placeholder="Avatar URL"
                autoComplete="url"
              />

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
                name="phone"
                label="Phone"
                type="tel"
                placeholder="+380000000000"
                autoComplete="tel"
              />
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </form>
        </FormProvider>
      </div>
    </Modal>
  );
}
