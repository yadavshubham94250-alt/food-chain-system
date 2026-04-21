const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'stockapp.db');

let db;

const getDB = () => {
  if (!db) {
    db = new Database(DB_PATH);
    console.log('✅ SQLite Database connected at:', DB_PATH);
    initializeDB(db);
  }
  return db;
};

const initializeDB = (db) => {
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      email       TEXT    NOT NULL UNIQUE,
      password    TEXT    NOT NULL,
      plan        TEXT    NOT NULL DEFAULT 'free',
      avatar      TEXT,
      created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS watchlist (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id    INTEGER NOT NULL,
      symbol     TEXT    NOT NULL,
      added_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(user_id, symbol)
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS predictions (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id      INTEGER NOT NULL,
      symbol       TEXT    NOT NULL,
      prediction   TEXT    NOT NULL,
      confidence   REAL    NOT NULL,
      created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  console.log('✅ Tables initialized: users, watchlist, predictions');
};

module.exports = { getDB };
