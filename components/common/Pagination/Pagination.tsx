'use client';

import Icon from '@/components/common/Icon/Icon';
import styles from './Pagination.module.css';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const VISIBLE_PAGES = 3;

// Three pages around the current one, clamped to the available range.
function getVisiblePages(currentPage: number, totalPages: number): number[] {
  const lastStart = Math.max(totalPages - VISIBLE_PAGES + 1, 1);
  const start = Math.min(Math.max(currentPage - 1, 1), lastStart);
  const length = Math.min(VISIBLE_PAGES, totalPages);

  return Array.from({ length }, (_, index) => start + index);
}

// Mobile has less room: two pages at either end, otherwise only the current one.
function isVisibleOnMobile(
  page: number,
  currentPage: number,
  totalPages: number,
): boolean {
  if (totalPages <= VISIBLE_PAGES) {
    return true;
  }

  if (currentPage <= 2) {
    return page <= 2;
  }

  if (currentPage >= totalPages - 1) {
    return page >= totalPages - 1;
  }

  return page === currentPage;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = getVisiblePages(currentPage, totalPages);
  const ellipsis = (
    <span className={`${styles.button} ${styles.ellipsis}`} aria-hidden="true">
      ...
    </span>
  );
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <nav className={styles.pagination} aria-label="Пагінація">
      <div className={styles.group}>
        <button
          type="button"
          className={styles.button}
          disabled={isFirstPage}
          aria-label="Перша сторінка"
          onClick={() => onPageChange(1)}
        >
          <Icon name="chevrons-left" size={20} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          className={styles.button}
          disabled={isFirstPage}
          aria-label="Попередня сторінка"
          onClick={() => onPageChange(currentPage - 1)}
        >
          <Icon name="chevron-left" size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div className={styles.group}>
        {pages[0] > 1 && ellipsis}

        {pages.map((page) => {
          const isActive = page === currentPage;
          const isMobile = isVisibleOnMobile(page, currentPage, totalPages);

          return (
            <button
              key={page}
              type="button"
              className={`${styles.button} ${isActive ? styles.active : ''} ${
                isMobile ? '' : styles.wideOnly
              }`}
              aria-label={`Сторінка ${page}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          );
        })}

        {pages[pages.length - 1] < totalPages && ellipsis}
      </div>

      <div className={styles.group}>
        <button
          type="button"
          className={styles.button}
          disabled={isLastPage}
          aria-label="Наступна сторінка"
          onClick={() => onPageChange(currentPage + 1)}
        >
          <Icon name="chevron-right" size={20} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          className={styles.button}
          disabled={isLastPage}
          aria-label="Остання сторінка"
          onClick={() => onPageChange(totalPages)}
        >
          <Icon name="chevrons-right" size={20} strokeWidth={1.5} />
        </button>
      </div>
    </nav>
  );
}
