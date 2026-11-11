import { Router } from 'express';
import { requireAuth } from '../middleware/auth';

export interface StudyRecord {
  id: number;
  leaderId: number;
  title: string;
  category: string;
  description: string;
  currentMembers: number;
  maxMembers: number;
  deadline: string;
}

export const studyStore: StudyRecord[] = [];
export const studiesRouter = Router();

studiesRouter.get('/', (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(50, Math.max(1, Number(req.query.limit || 12)));
  const category = String(req.query.category || 'ALL');
  const q = String(req.query.q || '').trim().toLowerCase();

  const filtered = studyStore.filter((s) => {
    const catOk = category === 'ALL' || s.category === category;
    const qOk = !q || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
    return catOk && qOk;
  });

  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);
  res.json({ total: filtered.length, page, limit, items });
});

studiesRouter.post('/', requireAuth, (req, res) => {
  const { title, category, description, maxMembers, deadline } = req.body ?? {};
  if (!title || !description) {
    return res.status(400).json({ error: '제목과 설명은 필수입니다.' });
  }
  const nextId = studyStore.length + 1;
  const record: StudyRecord = {
    id: nextId,
    leaderId: 1,
    title: String(title),
    category: String(category || 'GENERAL'),
    description: String(description),
    currentMembers: 1,
    maxMembers: Number(maxMembers || 6),
    deadline: String(deadline || '2026-12-01T23:59:59+09:00'),
  };
  studyStore.push(record);
  return res.status(201).json(record);
});

studiesRouter.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const found = studyStore.find((s) => s.id === id);
  if (!found) return res.status(404).json({ error: '스터디를 찾을 수 없습니다.' });
  return res.json(found);
});
