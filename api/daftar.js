import { createClient } from '@libsql/client';

const url = process.env.TURSO_DATABASE_URL;
const token = process.env.TURSO_AUTH_TOKEN;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Admin-Key');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (!url || !token) return res.status(500).json({ ok: false, error: 'db_not_configured' });
  const db = createClient({ url, authToken: token });
  await db.execute(`CREATE TABLE IF NOT EXISTS lpk_pendaftar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    wa TEXT NOT NULL,
    program TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);

  if (req.method === 'POST') {
    let body = req.body || {};
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
    const nama = String(body.nama || '').trim().slice(0, 120);
    const wa = String(body.wa || '').replace(/[^0-9+]/g, '').slice(0, 20);
    const program = String(body.program || '').trim().slice(0, 80);
    if (nama.length < 2 || wa.length < 9 || !program) {
      return res.status(400).json({ ok: false, error: 'invalid' });
    }
    await db.execute({ sql: 'INSERT INTO lpk_pendaftar (nama, wa, program) VALUES (?, ?, ?)', args: [nama, wa, program] });
    return res.status(200).json({ ok: true });
  }

  if (req.method === 'GET') {
    if (!process.env.ADMIN_KEY || req.headers['x-admin-key'] !== process.env.ADMIN_KEY) {
      return res.status(401).json({ ok: false, error: 'unauthorized' });
    }
    const rs = await db.execute('SELECT id, nama, wa, program, created_at FROM lpk_pendaftar ORDER BY id DESC');
    return res.status(200).json({ ok: true, rows: rs.rows });
  }

  return res.status(405).json({ ok: false, error: 'method' });
}
