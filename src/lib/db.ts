import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'finance.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL');

export function initDb() {
  const createTransactionsTable = `
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      amount REAL NOT NULL,
      description TEXT NOT NULL,
      bank_name TEXT,
      category_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `;

  const createCategoriesTable = `
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createMappingsTable = `
    CREATE TABLE IF NOT EXISTS mappings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      keyword TEXT NOT NULL UNIQUE,
      category_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );
  `;

  db.exec(createCategoriesTable);
  db.exec(createTransactionsTable);
  db.exec(createMappingsTable);

  // Seed default categories if empty
  const stmt = db.prepare('SELECT count(*) as count FROM categories');
  const result = stmt.get() as { count: number };

  if (result.count === 0) {
    const insertCategory = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
    const defaultCategories = [
      { name: 'Salary', type: 'income' },
      { name: 'Groceries', type: 'expense' },
      { name: 'Rent', type: 'expense' },
      { name: 'Utilities', type: 'expense' },
      { name: 'Entertainment', type: 'expense' },
      { name: 'Transport', type: 'expense' },
      { name: 'Shopping', type: 'expense' },
      { name: 'Health', type: 'expense' },
      { name: 'Services', type: 'expense' },
    ];

    const transaction = db.transaction(() => {
      for (const cat of defaultCategories) {
        insertCategory.run(cat.name, cat.type);
      }
    });
    transaction();
  }
}

export default db;
