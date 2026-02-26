import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import * as schema from './schema'

// Create SQLite database for testing
const sqlite = new Database(':memory:') // or './test.db' for file-based
const db = drizzle(sqlite, { schema })

// Initialize schema
export async function initTestDb() {
  // Create tables
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id TEXT PRIMARY KEY,
      code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      ice TEXT,
      rc TEXT,
      if_number TEXT,
      address TEXT,
      city TEXT,
      phone TEXT,
      email TEXT,
      balance REAL DEFAULT 0,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS suppliers (
      id TEXT PRIMARY KEY,
      code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      ice TEXT,
      rc TEXT,
      if_number TEXT,
      address TEXT,
      city TEXT,
      phone TEXT,
      email TEXT,
      balance REAL DEFAULT 0,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      sku TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category_id TEXT,
      unit TEXT DEFAULT 'PCS',
      sale_price REAL NOT NULL,
      purchase_price REAL,
      vat_rate INTEGER DEFAULT 20,
      track_stock INTEGER DEFAULT 1,
      min_stock INTEGER DEFAULT 0,
      max_stock INTEGER,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS employees (
      id TEXT PRIMARY KEY,
      employee_number TEXT UNIQUE NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      cin TEXT,
      cnss TEXT,
      department TEXT,
      position TEXT,
      hire_date TEXT,
      base_salary REAL,
      phone TEXT,
      email TEXT,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS invoices (
      id TEXT PRIMARY KEY,
      number TEXT UNIQUE NOT NULL,
      customer_id TEXT,
      date TEXT NOT NULL,
      due_date TEXT,
      status TEXT DEFAULT 'draft',
      total_ht REAL DEFAULT 0,
      total_tva REAL DEFAULT 0,
      total_ttc REAL DEFAULT 0,
      paid_amount REAL DEFAULT 0,
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    );

    CREATE TABLE IF NOT EXISTS invoice_lines (
      id TEXT PRIMARY KEY,
      invoice_id TEXT NOT NULL,
      product_id TEXT,
      description TEXT,
      quantity REAL NOT NULL,
      unit TEXT,
      unit_price REAL NOT NULL,
      vat_rate INTEGER DEFAULT 20,
      discount REAL DEFAULT 0,
      total REAL,
      FOREIGN KEY (invoice_id) REFERENCES invoices(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    );

    CREATE TABLE IF NOT EXISTS stock_movements (
      id TEXT PRIMARY KEY,
      number TEXT UNIQUE NOT NULL,
      date TEXT NOT NULL,
      type TEXT NOT NULL,
      source_warehouse_id TEXT,
      dest_warehouse_id TEXT,
      reason TEXT,
      total_value REAL DEFAULT 0,
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS journal_entries (
      id TEXT PRIMARY KEY,
      number TEXT UNIQUE NOT NULL,
      date TEXT NOT NULL,
      journal TEXT NOT NULL,
      reference TEXT,
      label TEXT,
      status TEXT DEFAULT 'draft',
      total_debit REAL DEFAULT 0,
      total_credit REAL DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `)
  
  return db
}

// Clean up
export async function closeTestDb() {
  sqlite.close()
}

// Reset for fresh tests
export async function resetTestDb() {
  const tables = ['customers', 'suppliers', 'products', 'employees', 'invoices', 'invoice_lines', 'stock_movements', 'journal_entries']
  for (const table of tables) {
    sqlite.exec(`DELETE FROM ${table}`)
  }
}

export { db, sqlite }
