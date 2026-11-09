import React, { useMemo, useState } from 'react';
import { StudyCard, type StudySummary } from '../components/StudyCard';

const CATEGORIES = ['전체', '알고리즘', '웹개발', 'AI/ML', '자격증', '어학'];

export function StudyListPage({ studies }: { studies: StudySummary[] }) {
  const [category, setCategory] = useState('전체');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studies.filter((s) => {
      const catOk = category === '전체' || s.category === category;
      const qOk = !q || s.title.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [studies, category, query]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3 py-1.5 text-sm ${
                category === c ? 'bg-indigo-600 text-white' : 'bg-white border text-slate-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="스터디 검색 (예: 알고리즘)"
          className="rounded-lg border bg-white px-3 py-1.5 text-sm"
        />
      </div>
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-white p-12 text-center text-sm text-slate-500">
          조건에 맞는 스터디가 없습니다. 새 스터디를 직접 개설해 보세요!
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <StudyCard key={s.id} study={s} />
          ))}
        </div>
      )}
    </section>
  );
}
