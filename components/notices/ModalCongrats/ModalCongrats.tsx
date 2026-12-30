'use client';

import Link from 'next/link';
import Modal from '@/components/common/Modal/Modal';
import styles from './ModalCongrats.module.css';

type ModalCongratsProps = {
  isOpen: boolean;
  onClose: () => void;
  onGoToProfile?: () => void;
};

export default function ModalCongrats({
  isOpen,
  onClose,
  onGoToProfile = onClose,
}: ModalCongratsProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="First favorite pet"
      className={styles.modal}
    >
      <div className={styles.wrapper}>
        <div className={styles.image} aria-hidden="true">
          🐈
        </div>

        <h2 className={styles.title}>Congrats</h2>

        <p className={styles.text}>
          The first fluff in the favorites! May your friendship be the happiest
          and filled with fun.
        </p>

        <Link className={styles.link} href="/profile" onClick={onGoToProfile}>
          Go to profile
        </Link>
      </div>
    </Modal>
  );
}
