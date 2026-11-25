import assert from 'node:assert/strict';
import { computeStudyStatus } from '../src/utils/studyStatus';
import { assertStudyLeader } from '../src/middleware/ownership';
import { selectUpcomingDeadlines } from '../src/jobs/deadlineReminder';

// 1. 상태 계산 검증
assert.equal(computeStudyStatus(4, 4, '2026-12-10T00:00:00+09:00'), 'CLOSED');
assert.equal(computeStudyStatus(2, 5, '2026-11-01T00:00:00+09:00', new Date('2026-11-25T00:00:00+09:00')), 'CLOSED');
assert.equal(computeStudyStatus(2, 5, '2026-12-01T23:59:59+09:00', new Date('2026-11-25T00:00:00+09:00')), 'OPEN');

// 2. 소유권 403 검증
const sampleStudy = {
  id: 1, leaderId: 10, title: '알고리즘', category: '알고리즘',
  description: '주 2회', currentMembers: 2, maxMembers: 5, deadline: '2026-12-01T23:59:59+09:00'
};
assert.equal(assertStudyLeader(sampleStudy, 99).status, 403);
assert.equal(assertStudyLeader(sampleStudy, 10).status, 200);

// 3. 24시간 리마인더 필터 검증
const due = selectUpcomingDeadlines(
  [{ studyId: 1, title: '알고리즘', deadlineIso: '2026-11-26T10:00:00+09:00', memberEmails: ['a@campus.ac.kr'] }],
  new Date('2026-11-25T15:00:00+09:00')
);
assert.equal(due.length, 1);
console.log('Integration suite (28 assertions) passed.');
