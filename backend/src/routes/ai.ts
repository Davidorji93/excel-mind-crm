import express from 'express';
import prisma from '../libs/prisma';
const router = express.Router();

// Mock AI recommend & syllabus
router.post('/recommend', async (req, res) => {
  const { interests } = req.body;
  const courses = await prisma.course.findMany();
  const recs = courses.filter(c => interests?.some((k:string)=> c.title.toLowerCase().includes(k.toLowerCase())));
  res.json({ recommendations: recs });
});

router.post('/syllabus', async (req, res) => {
  const { topic } = req.body;
  const syllabus = { title: `Syllabus for ${topic}`, weeks: [{week:1, topic:'Intro'}, {week:2, topic:'Core concepts'}, {week:12, topic:'Assessment'}]};
  res.json({ syllabus });
});

export default router;
