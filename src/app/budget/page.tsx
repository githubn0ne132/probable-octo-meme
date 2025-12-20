import Link from 'next/link';
import TransactionTable from '@/components/TransactionTable';
import styles from '../page.module.css';

export default function BudgetPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Finance Dashboard</h1>
        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>Overview</Link>
          <Link href="/budget" className={styles.activeLink}>Budget & Transactions</Link>
          <Link href="/import" className={styles.link}>Import Data</Link>
        </nav>
      </header>

      <main className={styles.main}>
        <TransactionTable />
      </main>
    </div>
  );
}
