/**
 * fileSystem.js — MISMA API pública que la versión de archivos JSON, ahora
 * respaldada por SQLite (utils/db.js). Las rutas Express no cambian.
 *
 * Las funciones siguen siendo async para conservar las firmas originales.
 * Las fotos siguen viviendo en disco (PHOTOS_DIR): solo los datos migran.
 */
const path = require('path');
const fs = require('fs').promises;
const { db } = require('./db');

const DATA_DIR = path.join(__dirname, '../data');
const PARKS_DIR = path.join(DATA_DIR, 'parks');       // legado (ya no se usa para datos)
const PHOTOS_DIR = path.join(DATA_DIR, 'photos');     // las fotos SÍ viven aquí
const COMMENTS_DIR = path.join(DATA_DIR, 'comments'); // legado
const BULLETINS_DIR = path.join(DATA_DIR, 'bulletins'); // legado

// ---------- índice ----------
const getMeta = db.prepare('SELECT value FROM meta WHERE key = ?');
const setMeta = db.prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
const listParkIds = db.prepare('SELECT id FROM parks ORDER BY position ASC, rowid ASC');

async function readIndex() {
  const lastIdRow = getMeta.get('lastParkId');
  return {
    parks: listParkIds.all().map(r => r.id),
    lastId: lastIdRow ? parseInt(lastIdRow.value, 10) : 0,
  };
}

async function writeIndex(index) {
  // Solo persiste lastId; la lista de parques vive en la tabla parks
  setMeta.run('lastParkId', String(index.lastId ?? 0));
}

// ---------- parques ----------
const getParkStmt = db.prepare('SELECT data FROM parks WHERE id = ?');
const upsertParkStmt = db.prepare('INSERT INTO parks (id, data) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data');
const deleteParkStmt = db.prepare('DELETE FROM parks WHERE id = ?');
const allParksStmt = db.prepare('SELECT data FROM parks ORDER BY position ASC, rowid ASC');

async function readPark(parkId) {
  const row = getParkStmt.get(parkId);
  if (!row) {
    const err = new Error(`Park not found: ${parkId}`);
    err.code = 'ENOENT'; // las rutas tratan el "no existe" como el fs original
    throw err;
  }
  return JSON.parse(row.data);
}

async function writePark(parkId, parkData) {
  upsertParkStmt.run(parkId, JSON.stringify(parkData));
}

async function deletePark(parkId) {
  deleteParkStmt.run(parkId);
  db.prepare('DELETE FROM comments WHERE park_id = ?').run(parkId);
  db.prepare('DELETE FROM bulletins WHERE park_id = ?').run(parkId);
}

async function readAllParks() {
  return allParksStmt.all().map(r => JSON.parse(r.data));
}

async function generateParkId() {
  const index = await readIndex();
  const newId = index.lastId + 1;
  return `park_${String(newId).padStart(3, '0')}`;
}

// ---------- comentarios ----------
const getCommentsStmt = db.prepare('SELECT data FROM comments WHERE park_id = ?');
const upsertCommentsStmt = db.prepare('INSERT INTO comments (park_id, data) VALUES (?, ?) ON CONFLICT(park_id) DO UPDATE SET data = excluded.data');

async function readComments(parkId) {
  const row = getCommentsStmt.get(parkId);
  return row ? JSON.parse(row.data) : { parkId, comments: [] };
}

async function writeComments(parkId, commentsData) {
  upsertCommentsStmt.run(parkId, JSON.stringify(commentsData));
}

// ---------- tablón ----------
const getBulletinsStmt = db.prepare('SELECT data FROM bulletins WHERE park_id = ?');
const upsertBulletinsStmt = db.prepare('INSERT INTO bulletins (park_id, data) VALUES (?, ?) ON CONFLICT(park_id) DO UPDATE SET data = excluded.data');

async function readBulletins(parkId) {
  const row = getBulletinsStmt.get(parkId);
  return row ? JSON.parse(row.data) : { parkId, bulletins: [], lastId: 0 };
}

async function writeBulletins(parkId, bulletinsData) {
  upsertBulletinsStmt.run(parkId, JSON.stringify(bulletinsData));
}

async function generateBulletinId(parkId) {
  const bulletinsData = await readBulletins(parkId);
  const newId = bulletinsData.lastId + 1;
  return `bulletin_${String(newId).padStart(3, '0')}`;
}

// ---------- fotos (siguen en disco) ----------
async function createPhotosDirectory(parkId) {
  const dir = path.join(PHOTOS_DIR, parkId);
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
  return dir;
}

module.exports = {
  readIndex,
  writeIndex,
  readPark,
  writePark,
  deletePark,
  readAllParks,
  readComments,
  writeComments,
  createPhotosDirectory,
  generateParkId,
  readBulletins,
  writeBulletins,
  generateBulletinId,
  PARKS_DIR,
  PHOTOS_DIR,
  COMMENTS_DIR,
  BULLETINS_DIR
};
