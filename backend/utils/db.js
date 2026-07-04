/**
 * db.js — capa SQLite (better-sqlite3) de App Park.
 *
 * Sustituye al almacenamiento en archivos JSON. Los documentos se guardan
 * serializados (columna `data`) para conservar EXACTAMENTE la misma forma que
 * devolvían los ficheros: las rutas Express no cambian ni una línea.
 *
 * Aislamiento de tests: bajo Jest se usa una base de datos temporal ÚNICA por
 * proceso (os.tmpdir), que se borra al arrancar. Esto elimina el estado
 * compartido en disco que hacía que los tests fueran flaky.
 */
const Database = require('better-sqlite3');
const path = require('path');
const os = require('os');
const fs = require('fs');

function resolveDbPath() {
  if (process.env.APPPARK_DB) return process.env.APPPARK_DB;
  if (process.env.JEST_WORKER_ID) {
    const p = path.join(os.tmpdir(), `apppark-test-${process.pid}-${process.env.JEST_WORKER_ID}.db`);
    try { fs.unlinkSync(p); } catch { /* primera vez */ }
    return p;
  }
  return path.join(__dirname, '../data/apppark.db');
}

const dbPath = resolveDbPath();
fs.mkdirSync(path.dirname(dbPath), { recursive: true }); // data/ puede no existir
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS parks (
    id TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    position INTEGER
  );
  CREATE TABLE IF NOT EXISTS comments (
    park_id TEXT PRIMARY KEY,
    data TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS bulletins (
    park_id TEXT PRIMARY KEY,
    data TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    token TEXT,
    created_at TEXT,
    last_login TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_users_token ON users(token);
`);

module.exports = { db };
