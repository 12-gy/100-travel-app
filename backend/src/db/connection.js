/**
 * Database connection module — sql.js (WASM SQLite, zero native deps)
 *
 * Supports two modes:
 * 1. File-based (production/dev) — reads/writes travel.db on disk
 * 2. In-memory (testing) — creates `:memory:` database for isolated tests
 *
 * sql.js requires async initSqlJs() on first load; after that,
 * database creation is synchronous.
 */
import initSqlJs from 'sql.js';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { dirname } from 'path';

let SQL = null; // singleton sql.js module

/**
 * Initialize sql.js engine (call once at app startup).
 * @returns {Promise<object>} the sql.js module
 */
export async function initSql() {
  if (!SQL) {
    SQL = await initSqlJs();
  }
  return SQL;
}

/**
 * Create a database instance.
 * @param {string} [dbPath] — ':memory:' for tests, file path for production
 * @returns {Promise<{db: Database, save: Function}>}
 */
export async function createDb(dbPath = null) {
  const sql = await initSql();
  const path = dbPath || null;

  let db;
  if (path === ':memory:' || path === null) {
    // In-memory database (testing)
    db = new sql.Database();
  } else {
    // File-based database (production)
    const dir = dirname(path);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

    if (existsSync(path)) {
      const buffer = readFileSync(path);
      db = new sql.Database(buffer);
    } else {
      db = new sql.Database();
    }
  }

  // Enable WAL mode + foreign keys
  db.run('PRAGMA journal_mode = WAL');
  db.run('PRAGMA foreign_keys = ON');

  return {
    db,
    /** Save to disk (no-op for in-memory databases) */
    save() {
      if (path && path !== ':memory:' && path !== null) {
        const data = db.export();
        writeFileSync(path, Buffer.from(data));
      }
    },
    /** Close database (and save first if file-based) */
    close() {
      if (path && path !== ':memory:' && path !== null) {
        const data = db.export();
        writeFileSync(path, Buffer.from(data));
      }
      db.close();
    },
  };
}

/**
 * Run schema DDL statements against a database.
 * @param {Database} db — sql.js database instance
 * @param {string} sql — semicolon-separated DDL statements
 */
export function execSchema(db, sql) {
  db.exec(sql);
}
