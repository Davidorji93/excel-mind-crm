import express from 'express';
import multer from 'multer';
import prisma from '../libs/prisma';
import { authGuard, roleGuard } from '../middleware/auth';
import PDFDocument from 'pdfkit';
import { Readable } from 'stream';
const upload = multer({ dest: '/tmp/uploads' });
const router = express.Router();

router.post('/submit', authGuard, roleGuard(['STUDENT']), upload.single('file'), async (req:any, res) => {
  const { courseId } = req.body;
  const assignment = await prisma.assignment.create({ data: { courseId, studentId: req.user.sub, filePath: req.file?.path }});
  const io = req.app.get('io');
  io?.emit('assignment_submitted', { assignmentId: assignment.id });
  res.json(assignment);
});

router.put('/grade', authGuard, roleGuard(['LECTURER']), async (req:any, res) => {
  const { assignmentId, grade } = req.body;
  const asg = await prisma.assignment.update({ where: { id: assignmentId }, data: { grade: Number(grade) }});
  const io = req.app.get('io');
  io?.emit('assignment_graded', { assignmentId: asg.id, grade: asg.grade });
  res.json(asg);
});

// Transcript PDF generation
router.get('/transcript/:studentId', authGuard, async (req:any, res) => {
  const studentId = req.params.studentId;
  const student = await prisma.user.findUnique({ where: { id: studentId }});
  if(!student) return res.status(404).json({ message: 'Student not found' });
  const assignments = await prisma.assignment.findMany({ where: { studentId }, include: { course: true }});
  // build PDF
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="transcript_${studentId}.pdf"`);
  doc.fontSize(20).text('Academic Transcript', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Name: ${student.name || student.email}`);
  doc.text(`Email: ${student.email}`);
  doc.moveDown();
  assignments.forEach(a=>{
    doc.text(`${a.course.title} - Grade: ${a.grade ?? 'N/A'}`);
  });
  doc.end();
  doc.pipe(res);
});

export default router;
