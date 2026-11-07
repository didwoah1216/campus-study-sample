const CATEGORIES = ['알고리즘', '웹개발', 'AI/ML', '자격증', '어학'];

export function buildSeedStudies(count = 30) {
  return Array.from({ length: count }, (_, idx) => {
    const n = idx + 1;
    const category = CATEGORIES[idx % CATEGORIES.length];
    return {
      id: n,
      leaderId: (idx % 4) + 1,
      title: `${category} 집중 스터디 ${n}기`,
      category,
      description: `매주 2회 오프라인/온라인 병행 ${category} 스터디입니다.`,
      maxMembers: 4 + (idx % 4),
      deadline: `2026-11-${String((idx % 28) + 2).padStart(2, '0')} 23:59:59`,
    };
  });
}

if (require.main === module) {
  const rows = buildSeedStudies(30);
  console.log(`Generated ${rows.length} seed studies.`);
}
