import Image from 'next/image';
import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.main}>
      <div className={`container ${styles.container}`}>
        <section className={styles.card}>
          <div className={styles.code} aria-label="Error 404">
            <span aria-hidden="true">4</span>

            <Image
              className={styles.cat}
              src="/images/not-found-cat@2x.png"
              alt=""
              width={280}
              height={280}
              sizes="(min-width: 1280px) 280px, (min-width: 768px) 200px, 120px"
              priority
            />

            <span aria-hidden="true">4</span>
          </div>

          <p className={styles.message}>Ooops! This page not found :(</p>

          <Link className={styles.homeLink} href="/home">
            To home page
          </Link>
        </section>
      </div>
    </main>
  );
}
