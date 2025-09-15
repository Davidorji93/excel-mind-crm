import express from 'express';
import prisma from '../libs/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuid } from 'uuid';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email }});
  if(!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ sub: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, email: user.email, role: user.role, name: user.name }});
});

router.post('/register', async (req, res) => {
  const { email, password, role, name } = req.body;
  const exists = await prisma.user.findUnique({ where: { email }});
  if(exists) return res.status(400).json({ message: 'User exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, password: hash, role: role || 'STUDENT', name }});
  res.json({ user: { id: user.id, email: user.email, role: user.role }});
});

// seed endpoint for convenience (dev)
router.post('/seed', async (req, res) => {
  const pw = await bcrypt.hash('Password123',10);
  await prisma.user.upsert({ where: { email: 'admin@example.com' }, update: {}, create: { email: 'admin@example.com', password: pw, role: 'ADMIN', name: 'Admin' }});
  await prisma.user.upsert({ where: { email: 'lecturer@example.com' }, update: {}, create: { email: 'lecturer@example.com', password: pw, role: 'LECTURER', name: 'Lecturer' }});
  await prisma.user.upsert({ where: { email: 'student@example.com' }, update: {}, create: { email: 'student@example.com', password: pw, role: 'STUDENT', name: 'Student' }});
  res.json({ message: 'seeded' });
});

export default router;
