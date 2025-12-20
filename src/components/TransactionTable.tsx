'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './TransactionTable.module.css';

interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
}

interface Transaction {
  id: number;
  date: string;
  amount: number;
  description: string;
  bank_name: string;
  category_id: number | null;
  category_name: string | null;
}

export default function TransactionTable() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch('/api/categories');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (error) {
      console.error('Failed to fetch categories', error);
    }
  }, []);

  const fetchTransactions = useCallback(async (pageNo: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/transactions?page=${pageNo}&limit=20`);
      if (res.ok) {
        const data = await res.json();
        setTransactions(data.data);
        setTotalPages(data.pagination.totalPages);
      }
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    void fetchTransactions(page);
  }, [page, fetchTransactions]);

  const handleCategoryChange = async (transactionId: number, categoryId: string) => {
    const id = parseInt(categoryId);
    // Optimistic update
    setTransactions(prev => prev.map(t =>
      t.id === transactionId ? { ...t, category_id: id } : t
    ));

    try {
      await fetch('/api/transactions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: transactionId, category_id: id }),
      });
    } catch (error) {
      console.error('Failed to update category', error);
      // Revert if needed (omitted for brevity)
    }
  };

  return (
    <div className={styles.container}>
      {loading && transactions.length === 0 ? (
        <p>Loading transactions...</p>
      ) : (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>{t.description}</td>
                  <td className={`${styles.amount} ${t.amount >= 0 ? styles.positive : styles.negative}`}>
                    {t.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                  </td>
                  <td>
                    <select
                      className={styles.select}
                      value={t.category_id || ''}
                      onChange={(e) => handleCategoryChange(t.id, e.target.value)}
                    >
                      <option value="">Uncategorized</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', color: '#888' }}>
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className={styles.pagination}>
            <span className={styles.pageInfo}>
              Page {page} of {totalPages || 1}
            </span>
            <div>
              <button
                className={styles.pageButton}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Previous
              </button>
              <button
                className={styles.pageButton}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
