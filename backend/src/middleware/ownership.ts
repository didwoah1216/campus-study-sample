import type { StudyRecord } from '../routes/studies';

export function assertStudyLeader(study: StudyRecord, requestUserId: number): { ok: boolean; status: number } {
  if (study.leaderId !== requestUserId) {
    return { ok: false, status: 403 };
  }
  return { ok: true, status: 200 };
}
