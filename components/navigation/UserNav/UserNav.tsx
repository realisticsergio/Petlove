'use client';

import UserBar from '@/components/navigation/UserBar/UserBar';
import styles from './UserNav.module.css';

type UserNavProps = {
  variant?: 'dark' | 'light';
  mobile?: boolean;
  onLogout: () => void;
  onNavigate?: () => void;
};

export default function UserNav({
  variant = 'dark',
  mobile = false,
  onLogout,
  onNavigate,
}: UserNavProps) {
  const userBar = <UserBar variant={variant} onNavigate={onNavigate} />;

  return (
    <div
      className={`${styles.userNav} ${styles[variant]} ${
        mobile ? styles.mobile : ''
      }`}
    >
      {mobile && userBar}

      <button type="button" className={styles.logout} onClick={onLogout}>
        Log Out
      </button>

      {!mobile && userBar}
    </div>
  );
}
