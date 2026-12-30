'use client';

import { useEffect } from 'react';
import Icon from '@/components/common/Icon/Icon';
import AuthNav from '@/components/navigation/AuthNav/AuthNav';
import Nav from '@/components/navigation/Nav/Nav';
import UserNav from '@/components/navigation/UserNav/UserNav';
import styles from './MobileMenu.module.css';

type MobileMenuProps = {
  isOpen: boolean;
  isLoggedIn: boolean;
  /** Text colour: light on the yellow panel, dark on the white one (/home). */
  variant: 'dark' | 'light';
  onClose: () => void;
  onLogout: () => void;
};

export default function MobileMenu({
  isOpen,
  isLoggedIn,
  variant,
  onClose,
  onLogout,
}: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <aside
        className={`${styles.menu} ${styles[variant]}`}
        aria-label="Мобільне меню"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.top}>
          <button
            type="button"
            className={styles.close}
            aria-label="Закрити меню"
            onClick={onClose}
          >
            <Icon name="x" size={32} strokeWidth={1.5} />
          </button>
        </div>

        <div className={styles.navigation}>
          <Nav variant={variant} mobile onNavigate={onClose} />
        </div>

        <div className={styles.auth}>
          {isLoggedIn ? (
            <UserNav
              variant={variant}
              mobile
              onLogout={onLogout}
              onNavigate={onClose}
            />
          ) : (
            <AuthNav variant={variant} mobile onNavigate={onClose} />
          )}
        </div>
      </aside>
    </div>
  );
}
