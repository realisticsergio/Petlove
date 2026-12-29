'use client';

import Link from 'next/link';
import Modal from '@/components/common/Modal/Modal';
import styles from './ModalAttention.module.css';

type ModalAttentionProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ModalAttention({
  isOpen,
  onClose,
}: ModalAttentionProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Authorization required">
      <div className={styles.wrapper}>
        <div className={styles.icon} aria-hidden="true">
          🐶
        </div>

        <h2 className={styles.title}>Attention</h2>

        <p className={styles.text}>
          We would like to remind you that certain functionality is available
          only to authorized users. If you have an account, please log in with
          your credentials. If you do not already have an account, you must
          register to access these features.
        </p>

        <div className={styles.actions}>
          <Link className={styles.login} href="/login" onClick={onClose}>
            Log in
          </Link>

          <Link className={styles.register} href="/register" onClick={onClose}>
            Registration
          </Link>
        </div>
      </div>
    </Modal>
  );
}
