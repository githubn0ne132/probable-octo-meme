import Link from 'next/link';
import DashboardCharts from '@/components/DashboardCharts';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Finance Dashboard</h1>
        <nav className={styles.nav}>
          <Link href="/" className={styles.activeLink}>Overview</Link>
          <Link href="/budget" className={styles.link}>Budget & Transactions</Link>
          <Link href="/import" className={styles.link}>Import Data</Link>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <DashboardCharts />
        </section>
      </main>
    </div>
  );
}
