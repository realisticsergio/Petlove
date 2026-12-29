'use client';

import Icon from '@/components/common/Icon/Icon';
import EditUserBtn from '@/components/profile/EditUserBtn/EditUserBtn';
import { useAppSelector } from '@/redux/hooks';
import styles from './UserBlock.module.css';

export default function UserBlock() {
  const user = useAppSelector((state) => state.auth.user);

  if (!user) {
    return null;
  }

  return (
    <div className={styles.userBlock}>
      <div className={styles.avatarWrapper}>
        {user.avatar ? (
          <img
            className={styles.avatar}
            src={user.avatar}
            alt={`${user.name} avatar`}
            width={110}
            height={110}
          />
        ) : (
          <div className={styles.defaultAvatar} aria-hidden="true">
            <Icon name="circle-user-round" size={64} strokeWidth={1.4} />
          </div>
        )}
      </div>

      {!user.avatar && <EditUserBtn variant="upload" />}

      <h2 className={styles.name}>{user.name}</h2>

      <address className={styles.contacts}>
        <a className={styles.contact} href={`mailto:${user.email}`}>
          <Icon name="mail" size={18} />
          <span>{user.email}</span>
        </a>

        {user.phone ? (
          <a
            className={styles.contact}
            href={`tel:${user.phone.replace(/\s/g, '')}`}
          >
            <Icon name="phone" size={18} />
            <span>{user.phone}</span>
          </a>
        ) : (
          <div className={styles.contact}>
            <Icon name="phone" size={18} />
            <span>Phone number is not added</span>
          </div>
        )}
      </address>
    </div>
  );
}
