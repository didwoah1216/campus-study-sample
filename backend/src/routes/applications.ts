import { Router } from 'express';
import { requireAuth } from '../middleware/auth';

export interface ApplicationRecord {
  id: number;
  studyId: number;
  userId: number;
  intro: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

const applications: ApplicationRecord[] = [];
export const applicationsRouter = Router();

applicationsRouter.post('/studies/:id/apply', requireAuth, (req, res) => {
  const studyId = Number(req.params.id);
  const intro = String(req.body?.intro || '').trim();
  if (!intro) return res.status(400).json({ error: '자기소개를 입력해 주세요.' });
  const dup = applications.find((a) => a.studyId === studyId && a.userId === 1);
  if (dup) return res.status(409).json({ error: '이미 신청한 스터디입니다.' });
  const item: ApplicationRecord = {
    id: applications.length + 1,
    studyId,
    userId: 1,
    intro,
    status: 'PENDING',
  };
  applications.push(item);
  return res.status(201).json(item);
});

applicationsRouter.patch('/studies/:id/members/:memberId', requireAuth, (req, res) => {
  const memberId = Number(req.params.memberId);
  const nextStatus = req.body?.status;
  if (nextStatus !== 'APPROVED' && nextStatus !== 'REJECTED') {
    return res.status(400).json({ error: 'status는 APPROVED 또는 REJECTED여야 합니다.' });
  }
  const found = applications.find((a) => a.id === memberId);
  if (!found) return res.status(404).json({ error: '신청 내역을 찾을 수 없습니다.' });
  found.status = nextStatus;
  return res.json(found);
});
