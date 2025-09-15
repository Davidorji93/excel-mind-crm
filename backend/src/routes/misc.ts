import express from 'express';
import prisma from '../libs/prisma';
const router = express.Router();

// Plagiarism mock: simple normalized token overlap score
router.post('/plagiarism/check', async (req, res) => {
  const { textA, textB } = req.body;
  if(!textA || !textB) return res.status(400).json({ message: 'Provide textA and textB' });
  const s1 = textA.toLowerCase().split(/\W+/).filter(Boolean);
  const s2 = textB.toLowerCase().split(/\W+/).filter(Boolean);
  const set1 = new Set(s1);
  const set2 = new Set(s2);
  const intersection = Array.from(set1).filter(x => set2.has(x)).length;
  const score = intersection / Math.max(set1.size, set2.size);
  res.json({ score, percent: Math.round(score*100) });
});

export default router;
