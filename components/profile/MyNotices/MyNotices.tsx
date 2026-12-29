'use client';

import Link from 'next/link';
import { useState } from 'react';
import NoticesItem from '@/components/notices/NoticesItem/NoticesItem';
import { useFavoriteToggle } from '@/hooks/useFavoriteToggle';
import { useAppSelector } from '@/redux/hooks';
import ModalNotice from '@/components/notices/ModalNotice/ModalNotice';
import styles from './MyNotices.module.css';

type ActiveTab = 'favorites' | 'viewed';

export default function MyNotices() {
  const user = useAppSelector((state) => state.auth.user);

  const [activeTab, setActiveTab] = useState<ActiveTab>('favorites');
  const { isFavorite, toggleFavorite, updatingNoticeId } = useFavoriteToggle();
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);

  const favorites = user?.noticesFavorites ?? [];
  const viewed = user?.noticesViewed ?? [];

  const notices = activeTab === 'favorites' ? favorites : viewed;

  return (
    <>
      <section className={styles.section}>
        <h2 className="visually-hidden">My notices</h2>

        <div className={styles.tabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'favorites'}
            className={`${styles.tab} ${
              activeTab === 'favorites' ? styles.active : ''
            }`}
            onClick={() => setActiveTab('favorites')}
          >
            My favorite pets
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'viewed'}
            className={`${styles.tab} ${
              activeTab === 'viewed' ? styles.active : ''
            }`}
            onClick={() => setActiveTab('viewed')}
          >
            Viewed
          </button>
        </div>

        {notices.length > 0 ? (
          <ul className={styles.list}>
            {notices.map((notice) => {
              const favorite = isFavorite(notice._id);

              return (
                <li key={notice._id}>
                  <NoticesItem
                    notice={notice}
                    action={favorite ? 'remove' : 'none'}
                    isFavorite={favorite}
                    isActionLoading={updatingNoticeId === notice._id}
                    onAction={() => toggleFavorite(notice)}
                    onLearnMore={() => setSelectedNoticeId(notice._id)}
                  />
                </li>
              );
            })}
          </ul>
        ) : (
          <div className={styles.empty}>
            {activeTab === 'favorites' ? (
              <p>
                Oops, looks like there aren&apos;t any furries on our adorable
                page yet. Do not worry! View your pets on the{' '}
                <Link className={styles.emptyLink} href="/notices">
                  &quot;find your favorite pet&quot;
                </Link>{' '}
                page and add them to your favorites.
              </p>
            ) : (
              <p>You have not viewed any notices yet.</p>
            )}
          </div>
        )}
      </section>
      <ModalNotice
        noticeId={selectedNoticeId}
        isOpen={Boolean(selectedNoticeId)}
        onClose={() => setSelectedNoticeId(null)}
      />
    </>
  );
}
