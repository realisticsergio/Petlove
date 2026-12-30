'use client';

import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import Icon from '@/components/common/Icon/Icon';
import styles from './Modal.module.css';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  ariaLabel: string;
  /** May set `--modal-width` to override the default width from 768px. */
  className?: string;
};

export default function Modal({
  isOpen,
  onClose,
  children,
  ariaLabel,
  className = '',
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${className}`}
      aria-label={ariaLabel}
      onCancel={onClose}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className={styles.content}>
        <button
          type="button"
          className={styles.close}
          aria-label="Закрити модальне вікно"
          onClick={onClose}
        >
          <Icon name="x" size={24} strokeWidth={1.5} />
        </button>

        {children}
      </div>
    </dialog>
  );
}
