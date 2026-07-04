/**
 * auth.js — misma API (loginOrRegister, verifyToken, generateToken), ahora
 * sobre SQLite (tabla users) en lugar de users.json.
 */
const { v4: uuidv4 } = require('uuid');
const { db } = require('./db');

const findByEmail = db.prepare('SELECT * FROM users WHERE email = ?');
const findByToken = db.prepare('SELECT * FROM users WHERE token = ?');
const insertUser = db.prepare('INSERT INTO users (id, email, token, created_at, last_login) VALUES (?, ?, ?, ?, ?)');
const refreshToken = db.prepare('UPDATE users SET token = ?, last_login = ? WHERE id = ?');

// Generar token de autenticación
function generateToken() {
  return uuidv4();
}

// Validar formato de email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Login o registro con email (sin password)
async function loginOrRegister(email) {
  if (!email || !isValidEmail(email)) {
    throw new Error('Email inválido');
  }

  const now = new Date().toISOString();
  let user = findByEmail.get(email);
  const token = generateToken();

  if (user) {
    refreshToken.run(token, now, user.id);
    user = { ...user, token };
  } else {
    user = { id: uuidv4(), email, token, created_at: now, last_login: now };
    insertUser.run(user.id, user.email, user.token, user.created_at, user.last_login);
  }

  return { id: user.id, email: user.email, token: user.token };
}

// Verificar token
async function verifyToken(token) {
  if (!token) return null;
  const user = findByToken.get(token);
  if (!user) return null;
  return { id: user.id, email: user.email };
}

module.exports = {
  loginOrRegister,
  verifyToken,
  generateToken
};
