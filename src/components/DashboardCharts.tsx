'use client';

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { useEffect, useState } from 'react';
import styles from './DashboardCharts.module.css';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

interface Stats {
  summary: {
    income: number;
    expense: number;
    uncategorized: number;
    net: number;
  };
  expenseByCategory: { name: string; total: number }[];
}

export default function DashboardCharts() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));
  }, []);

  if (!stats) return <div className={styles.loading}>Loading charts...</div>;

  const summaryData = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        data: [stats.summary.income, stats.summary.expense],
        backgroundColor: ['#4caf50', '#f44336'],
        hoverBackgroundColor: ['#45a049', '#e53935'],
        borderWidth: 0,
      },
    ],
  };

  const expenseData = {
    labels: stats.expenseByCategory.map(i => i.name),
    datasets: [
      {
        label: 'Expenses by Category',
        data: stats.expenseByCategory.map(i => i.total),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.title}>In vs Out</h3>
        <div className={styles.chartWrapper}>
          <Doughnut data={summaryData} options={{ maintainAspectRatio: false }} />
        </div>
        <div className={styles.summaryText}>
          <p>Net: <span className={stats.summary.net >= 0 ? styles.positive : styles.negative}>
            {stats.summary.net.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
          </span></p>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.title}>Expenses by Category</h3>
        <div className={styles.chartWrapper}>
          <Bar
            data={expenseData}
            options={{
              maintainAspectRatio: false,
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
