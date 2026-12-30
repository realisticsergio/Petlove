'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Icon from '@/components/common/Icon/Icon';
import Loader from '@/components/common/Loader/Loader';
import Modal from '@/components/common/Modal/Modal';
import ModalCongrats from '@/components/notices/ModalCongrats/ModalCongrats';
import { useFavoriteToggle } from '@/hooks/useFavoriteToggle';
import { addViewed } from '@/redux/auth/authSlice';
import { useAppDispatch } from '@/redux/hooks';
import { fetchNoticeById } from '@/services/notices';
import type { Notice } from '@/types/notices';
import { formatBirthday } from '@/utils/formatDate';
import { getErrorMessage } from '@/utils/getErrorMessage';
import styles from './ModalNotice.module.css';

const MAX_STARS = 5;

type ModalNoticeProps = {
  noticeId: string | null;
  isOpen: boolean;
  onClose: () => void;
};

export default function ModalNotice({
  noticeId,
  isOpen,
  onClose,
}: ModalNoticeProps) {
  const dispatch = useAppDispatch();
  const {
    isFavorite,
    toggleFavorite,
    updatingNoticeId,
    isCongratsOpen,
    closeCongrats,
  } = useFavoriteToggle();

  const [loadedNotice, setLoadedNotice] = useState<Notice | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!isOpen || !noticeId) {
      return;
    }

    const currentNoticeId = noticeId;
    let isCancelled = false;

    async function loadNotice() {
      try {
        setIsLoading(true);
        setLoadError(false);

        const data = await fetchNoticeById(currentNoticeId);

        if (!isCancelled) {
          setLoadedNotice(data);
          dispatch(addViewed(data));
        }
      } catch (error) {
        if (!isCancelled) {
          setLoadError(true);
          toast.error(
            getErrorMessage(error, 'Не вдалося завантажити оголошення.'),
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadNotice();

    return () => {
      isCancelled = true;
    };
  }, [dispatch, isOpen, noticeId]);

  // Ignore the previously opened notice while another one loads or fails.
  const notice = loadedNotice?._id === noticeId ? loadedNotice : null;
  const isFavoriteLoading = notice !== null && updatingNoticeId === notice._id;

  const owner = notice && typeof notice.user === 'object' ? notice.user : null;

  const contactHref = owner?.phone
    ? `tel:${owner.phone.replace(/\s/g, '')}`
    : owner?.email
      ? `mailto:${owner.email}`
      : null;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        ariaLabel="Notice information"
        className={styles.modal}
      >
        <div className={styles.wrapper}>
          {isLoading && <Loader label="Loading notice" />}

          {!isLoading && loadError && (
            <p className={styles.error}>
              Notice information could not be loaded.
            </p>
          )}

          {!isLoading && notice && (
            <>
              <div className={styles.imageWrapper}>
                <img
                  className={styles.image}
                  src={notice.imgURL}
                  alt={notice.title}
                  width={150}
                  height={150}
                />

                <span className={styles.category}>{notice.category}</span>
              </div>

              <h2 className={styles.title}>{notice.title}</h2>

              <div className={styles.popularity}>
                <span className="visually-hidden">Popularity:</span>

                {Array.from({ length: MAX_STARS }, (_, index) => (
                  <Icon
                    key={index}
                    name="star"
                    size={16}
                    fill="currentColor"
                    strokeWidth={0}
                    className={
                      index < notice.popularity ? styles.filledStar : undefined
                    }
                  />
                ))}

                <span>{notice.popularity}</span>
              </div>

              <dl className={styles.details}>
                <div>
                  <dt>Name</dt>
                  <dd>{notice.name}</dd>
                </div>

                <div>
                  <dt>Birthday</dt>
                  <dd>{formatBirthday(notice.birthday)}</dd>
                </div>

                <div>
                  <dt>Sex</dt>
                  <dd>{notice.sex}</dd>
                </div>

                <div>
                  <dt>Species</dt>
                  <dd>{notice.species}</dd>
                </div>
              </dl>

              <p className={styles.comment}>{notice.comment}</p>

              {notice.price !== undefined && (
                <p className={styles.price}>${notice.price}</p>
              )}

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.favoriteButton}
                  disabled={isFavoriteLoading}
                  onClick={() => toggleFavorite(notice)}
                >
                  {isFavoriteLoading
                    ? 'Updating...'
                    : isFavorite(notice._id)
                      ? 'Remove from'
                      : 'Add to'}

                  <Icon
                    name="heart"
                    size={18}
                    fill={isFavorite(notice._id) ? 'currentColor' : 'none'}
                  />
                </button>

                {contactHref ? (
                  <a className={styles.contactButton} href={contactHref}>
                    Contact
                  </a>
                ) : (
                  <span
                    className={`${styles.contactButton} ${styles.disabled}`}
                  >
                    Contact
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </Modal>

      <ModalCongrats
        isOpen={isCongratsOpen}
        onClose={closeCongrats}
        onGoToProfile={() => {
          closeCongrats();
          onClose();
        }}
      />
    </>
  );
}
