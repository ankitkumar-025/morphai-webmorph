import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'morphai-db.json');

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, keyHex] = String(storedHash).split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function createInitialDb() {
  return {
    users: [
      {
        id: 'usr-admin',
        name: 'Alex Morgan',
        email: 'alex@morphai.dev',
        role: 'Admin',
        passwordHash: hashPassword('morphai123'),
        createdAt: new Date().toISOString(),
      },
      {
        id: 'usr-analyst',
        name: 'Priya Nair',
        email: 'priya@morphai.dev',
        role: 'Analyst',
        passwordHash: hashPassword('morphai123'),
        createdAt: new Date().toISOString(),
      },
      {
        id: 'usr-viewer',
        name: 'Demo Viewer',
        email: 'viewer@morphai.dev',
        role: 'Viewer',
        passwordHash: hashPassword('morphai123'),
        createdAt: new Date().toISOString(),
      },
    ],
    preferencesByUser: {},
    savedWorkspacesByUser: {},
    historyByUser: {},
    auditLogs: [],
  };
}

export function readDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    const fallback = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

export function writeDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
}
