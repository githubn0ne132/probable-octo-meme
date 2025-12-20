import Link from 'next/link';
import UploadForm from '@/components/UploadForm';
import styles from '../page.module.css'; // Reuse main layout styles

export default function ImportPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Finance Dashboard</h1>
        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>Overview</Link>
          <Link href="/budget" className={styles.link}>Budget & Transactions</Link>
          <Link href="/import" className={styles.activeLink}>Import Data</Link>
        </nav>
      </header>

      <main className={styles.main}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <UploadForm />
        </div>
      </main>
    </div>
  );
}
