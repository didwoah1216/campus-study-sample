export type StudyStatus = 'OPEN' | 'CLOSED';

export function computeStudyStatus(
  currentMembers: number,
  maxMembers: number,
  deadlineIso: string,
  now = new Date()
): StudyStatus {
  if (currentMembers >= maxMembers) return 'CLOSED';
  const deadline = new Date(deadlineIso);
  if (!Number.isNaN(deadline.getTime()) && deadline.getTime() < now.getTime()) {
    return 'CLOSED';
  }
  return 'OPEN';
}
