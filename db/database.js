import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

// create database folder if it doesn't exist
const dbFolder = path.join(process.cwd(), "database");
if (!fs.existsSync(dbFolder)) {
  fs.mkdirSync(dbFolder);
}

// create database file
const db = new Database(path.join(dbFolder, "shalimar.db"));

// create tables
db.exec(`
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_name TEXT,
  phone TEXT,
  address TEXT,
  type TEXT,
  subtotal REAL,
  delivery REAL,
  total REAL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER,
  name TEXT,
  price REAL,
  qty INTEGER
);
`);

export default db;