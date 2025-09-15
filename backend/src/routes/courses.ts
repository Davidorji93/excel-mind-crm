import express from 'express';
import prisma from '../libs/prisma';
import { authGuard, roleGuard } from '../middleware/auth';
import { v4 as uuid } from 'uuid';

const router = express.Router();

router.get('/', async (req, res) => {
  const courses = await prisma.course.findMany();
  res.json(courses);
});

router.post('/', authGuard, roleGuard(['LECTURER','ADMIN']), async (req:any, res) => {
  const { title, credits } = req.body;
  const lecturerId = req.user.sub;
  const course = await prisma.course.create({ data: { title, credits: credits||3, lecturerId }});
  res.json(course);
});

router.post('/enroll', authGuard, roleGuard(['STUDENT']), async (req:any, res) => {
  const { courseId } = req.body;
  const existing = await prisma.enrollment.findFirst({ where: { courseId, studentId: req.user.sub }});
  if(existing) return res.status(400).json({ message: 'Already requested' });
  const enrollment = await prisma.enrollment.create({ data: { courseId, studentId: req.user.sub }});
  // send socket notification to lecturers/admins (simple)
  const io = req.app.get('io');
  io?.emit('enrollment_requested', { enrollmentId: enrollment.id });
  res.json(enrollment);
});

router.put('/enrollment/:id/approve', authGuard, roleGuard(['ADMIN']), async (req, res) => {
  const id = req.params.id;
  const en = await prisma.enrollment.update({ where: { id }, data: { status: 'APPROVED' }});
  res.json(en);
});

export default router;
