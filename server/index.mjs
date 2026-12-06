import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { requireAuth, requireRole, signToken, verifyToken, extractBearer } from './auth.mjs';
import { hashPassword, readDb, verifyPassword, writeDb } from './db.mjs';
import { analyzeIntentOnServer } from './intentService.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 4000);

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  const db = readDb();
  res.json({
    status: 'ok',
    service: 'MorphAI WebMorph API',
    database: 'File-Backed JSON Store (morphai-db.json)',
    usersCount: db.users.length,
    geminiIntegrationEnabled: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Authentication routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name || !email || !password || String(password).length < 6) {
    return res.status(400).json({ error: 'Name, email, and password (min 6 chars) are required.' });
  }
  const db = readDb();
  const normalizedEmail = String(email).trim().toLowerCase();
  if (db.users.some((u) => u.email === normalizedEmail)) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }
  const safeRole = ['Admin', 'Analyst', 'Viewer'].includes(role) ? role : 'Analyst';
  const newUser = {
    id: `usr-${Date.now()}`,
    name: String(name).trim(),
    email: normalizedEmail,
    role: safeRole,
    passwordHash: hashPassword(String(password)),
    createdAt: new Date().toISOString(),
  };
  db.users.push(newUser);
  writeDb(db);

  const token = signToken(newUser);
  res.status(201).json({
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const db = readDb();
  const normalizedEmail = String(email).trim().toLowerCase();
  const user = db.users.find((u) => u.email === normalizedEmail);
  if (!user || !verifyPassword(String(password), user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const token = signToken(user);
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// Intent Analysis API (optional Gemini integration + hybrid fallback)
app.post('/api/intent/analyze', async (req, res) => {
  const { command } = req.body || {};
  const result = await analyzeIntentOnServer(command);
  res.json(result);
});

// User Preferences Persistence API
app.get('/api/preferences', requireAuth, (req, res) => {
  const db = readDb();
  res.json({
    preferences: db.preferencesByUser[req.user.id] || null,
  });
});

app.put('/api/preferences', requireAuth, (req, res) => {
  const db = readDb();
  db.preferencesByUser[req.user.id] = req.body?.preferences || {};
  writeDb(db);
  res.json({ ok: true, preferences: db.preferencesByUser[req.user.id] });
});

// Saved Workspaces API (Role-protected write for Admin & Analyst)
app.get('/api/workspaces', requireAuth, (req, res) => {
  const db = readDb();
  res.json({
    workspaces: db.savedWorkspacesByUser[req.user.id] || [],
  });
});

app.post('/api/workspaces', requireAuth, requireRole(['Admin', 'Analyst']), (req, res) => {
  const workspace = req.body?.workspace;
  if (!workspace || !workspace.layoutId) {
    return res.status(400).json({ error: 'Valid workspace configuration is required.' });
  }
  const db = readDb();
  const existing = db.savedWorkspacesByUser[req.user.id] || [];
  const filtered = existing.filter((w) => w.layoutId !== workspace.layoutId);
  db.savedWorkspacesByUser[req.user.id] = [workspace, ...filtered].slice(0, 12);
  writeDb(db);
  res.status(201).json({ workspaces: db.savedWorkspacesByUser[req.user.id] });
});

// Interaction History API
app.get('/api/history', requireAuth, (req, res) => {
  const db = readDb();
  res.json({ history: db.historyByUser[req.user.id] || [] });
});

app.post('/api/history', requireAuth, (req, res) => {
  const entry = req.body?.entry;
  if (!entry || !entry.id) {
    return res.status(400).json({ error: 'History entry is required.' });
  }
  const db = readDb();
  const existing = db.historyByUser[req.user.id] || [];
  db.historyByUser[req.user.id] = [entry, ...existing].slice(0, 20);
  writeDb(db);
  res.status(201).json({ history: db.historyByUser[req.user.id] });
});

// Admin-only Audit endpoint demonstrating RBAC authorization
app.post('/api/operations/audit', requireAuth, requireRole(['Admin']), (req, res) => {
  const db = readDb();
  const record = {
    id: `aud-${Date.now()}`,
    actor: req.user.email,
    action: req.body?.action || 'SYSTEM_AUDIT',
    timestamp: new Date().toISOString(),
  };
  db.auditLogs = [record, ...(db.auditLogs || [])].slice(0, 50);
  writeDb(db);
  res.status(201).json({ ok: true, record });
});

// Optional status summary endpoint
app.get('/api/session/status', (req, res) => {
  const token = extractBearer(req);
  const payload = verifyToken(token);
  res.json({
    authenticated: Boolean(payload),
    user: payload ? { id: payload.sub, name: payload.name, email: payload.email, role: payload.role } : null,
  });
});

// Serve built Vite frontend in production
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`MorphAI Express API & Database Server listening on http://localhost:${PORT}`);
});
