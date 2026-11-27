export type StudyStatus = 'OPEN' | 'CLOSED';

export function normalizeQuery(raw: unknown): string {
  return String(raw ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
}

export function computeStudyStatus(
  currentMembers: number,
  maxMembers: number,
  deadlineIso: string,
  now = new Date()
): StudyStatus {
  if (currentMembers >= maxMembers) return 'CLOSED';
  const normalized = deadlineIso.includes('+') || deadlineIso.endsWith('Z')
    ? deadlineIso
    : `${deadlineIso.replace(' ', 'T')}+09:00`;
  const deadline = new Date(normalized);
  if (!Number.isNaN(deadline.getTime()) && deadline.getTime() < now.getTime()) {
    return 'CLOSED';
  }
  return 'OPEN';
}
