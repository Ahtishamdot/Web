import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import productRoutes from '../Routes/productRoutes.js';
import { seedDemoData } from '../models/models.js';
import { ACCOUNTS, createSession, endSession, requireRole } from './session.js';

export const app = express();
app.use(cors());
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, database: mongoose.connection.readyState === 1 }));

app.post('/api/login', (req, res) => {
  const { email, password, role } = req.body || {};
  const account = ACCOUNTS.find(u => u.email === String(email || '').toLowerCase().trim() && u.password === password && u.role === role);
  if (!account) return res.status(401).json({ message: 'Wrong email, password, or role.' });
  console.log(`[LOGIN] ${role}: ${account.email}`);
  res.json({ message: 'Logged in.', ...createSession(account) });
});
app.post('/api/logout', requireRole('customer', 'seller', 'admin'), (req, res) => {
  endSession(req);
  res.json({ message: 'Logged out.' });
});

// Same Controller + Routes approach as your teacher's Express example.
app.use('/api', productRoutes);
app.use((_req, res) => res.status(404).json({ message: 'Endpoint not found.' }));
app.use((err, _req, res, _next) => {
  console.error('[API ERROR]', err.message);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON.' });
  if (err.code === 11000) return res.status(409).json({ message: 'Record with this name or ID already exists.' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: 'Invalid record data.' });
  res.status(500).json({ message: 'Server could not complete the request.' });
});

export async function start() {
  if (!process.env.MONGO_URI || process.env.MONGO_URI.includes('YOUR_CLUSTER')) {
    throw new Error('Set a valid MONGO_URI in backend/.env first.');
  }
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  await seedDemoData();
  const port = Number(process.env.PORT || 4000);
  return app.listen(port, () => console.log(`Bharosa backend and MongoDB running on http://localhost:${port}`));
}

// Running this file directly starts the API; importing it in tests does not.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  start().catch(err => { console.error('Startup failed:', err.message); process.exitCode = 1; });
}
