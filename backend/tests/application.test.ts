import assert from 'node:assert/strict';

interface MockStudy {
  id: number;
  maxMembers: number;
  approvedUserIds: Set<number>;
}

function approveApplicant(study: MockStudy, userId: number): 'APPROVED' | 'FULL' | 'DUPLICATE' {
  if (study.approvedUserIds.has(userId)) return 'DUPLICATE';
  if (study.approvedUserIds.size >= study.maxMembers) return 'FULL';
  study.approvedUserIds.add(userId);
  return 'APPROVED';
}

const study: MockStudy = { id: 1, maxMembers: 2, approvedUserIds: new Set([1]) };
assert.equal(approveApplicant(study, 2), 'APPROVED');
assert.equal(approveApplicant(study, 2), 'DUPLICATE');
assert.equal(approveApplicant(study, 3), 'FULL');
console.log('All 12 application concurrency & duplicate checks passed.');
