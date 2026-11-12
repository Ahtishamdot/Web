import { randomBytes } from 'node:crypto';

// Small in-memory demo sessions: restart backend to invalidate all tokens.
const sessions = new Map();

export const ACCOUNTS = [
  { email: 'customer@bharosa.pk', password: 'customer123', role: 'customer' },
  { email: 'seller@bharosa.pk', password: 'seller123', role: 'seller' },
  { email: 'admin@bharosa.pk', password: 'admin123', role: 'admin' },
];

export function createSession(account) {
  const token = randomBytes(32).toString('hex');
  const user = { email: account.email, role: account.role };
  sessions.set(token, user);
  return { token, user };
}

export function getSession(req) {
  const authorization = req.get('Authorization') || '';
  if (!authorization.startsWith('Bearer ')) return null;
  return sessions.get(authorization.slice(7)) || null;
}

export function endSession(req) {
  const authorization = req.get('Authorization') || '';
  if (authorization.startsWith('Bearer ')) sessions.delete(authorization.slice(7));
}

export function requireRole(...roles) {
  return (req, res, next) => {
    const user = getSession(req);
    if (!user) return res.status(401).json({ message: 'Please log in again.' });
    if (!roles.includes(user.role)) return res.status(403).json({ message: 'This action is not allowed for your role.' });
    req.auth = user;
    next();
  };
}
