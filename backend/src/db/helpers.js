/**
 * Database query helpers for sql.js
 *
 * sql.js Statement API methods:
 *   - stmt.bind(params) — bind parameters
 *   - stmt.step() — advance one row, returns true if row exists
 *   - stmt.getAsObject() — get current row as plain object
 *   - stmt.run() — execute non-query statement
 *   - stmt.free() — release statement resources
 *
 * These helpers wrap the raw API into familiar db.all/get/run verbs.
 */

/**
 * Execute SELECT and return all rows.
 * @param {import('sql.js').Database} db
 * @param {string} sql
 * @param {Array} [params]
 * @returns {Array<object>}
 */
export function dbAll(db, sql, params = []) {
  const stmt = db.prepare(sql);
  if (params.length > 0) stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

/**
 * Execute SELECT and return first row.
 * @param {import('sql.js').Database} db
 * @param {string} sql
 * @param {Array} [params]
 * @returns {object|null}
 */
export function dbGet(db, sql, params = []) {
  const stmt = db.prepare(sql);
  if (params.length > 0) stmt.bind(params);
  let row = null;
  if (stmt.step()) {
    row = stmt.getAsObject();
  }
  stmt.free();
  return row || null;
}

/**
 * Execute INSERT/UPDATE/DELETE statement.
 * @param {import('sql.js').Database} db
 * @param {string} sql
 * @param {Array} [params]
 * @returns {object} { changes: number }
 */
export function dbRun(db, sql, params = []) {
  const stmt = db.prepare(sql);
  if (params.length > 0) stmt.bind(params);
  stmt.step(); // execute
  const changes = db.getRowsModified();
  stmt.free();
  return { changes };
}
