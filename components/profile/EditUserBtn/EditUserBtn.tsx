'use client';

import { useState } from 'react';
import Icon from '@/components/common/Icon/Icon';
import ModalEditUser from '@/components/profile/ModalEditUser/ModalEditUser';
import { useAppSelector } from '@/redux/hooks';
import styles from './EditUserBtn.module.css';

type EditUserBtnProps = {
  variant?: 'icon' | 'upload';
};

export default function EditUserBtn({ variant = 'icon' }: EditUserBtnProps) {
  const user = useAppSelector((state) => state.auth.user);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {variant === 'upload' ? (
        <button
          type="button"
          className={styles.upload}
          onClick={() => setIsModalOpen(true)}
        >
          Upload photo
        </button>
      ) : (
        <button
          type="button"
          className={styles.button}
          aria-label="Edit profile"
          onClick={() => setIsModalOpen(true)}
        >
          <Icon name="pencil" size={18} strokeWidth={1.8} />
        </button>
      )}

      {isModalOpen && user && (
        <ModalEditUser user={user} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
}
