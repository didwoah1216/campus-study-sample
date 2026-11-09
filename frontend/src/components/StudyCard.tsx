import React from 'react';

export interface StudySummary {
  id: number;
  title: string;
  category: string;
  currentMembers: number;
  maxMembers: number;
  deadline: string;
  status?: 'OPEN' | 'CLOSED';
}

export function StudyCard({ study }: { study: StudySummary }) {
  const closed = study.status === 'CLOSED' || study.currentMembers >= study.maxMembers;
  return (
    <article className="rounded-xl border bg-white p-5 shadow-sm transition hover:border-indigo-300">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
          {study.category}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            closed ? 'bg-slate-200 text-slate-600' : 'bg-emerald-50 text-emerald-700'
          }`}
        >
          {closed ? '마감' : '모집중'}
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold text-slate-900">{study.title}</h3>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>인원 {study.currentMembers} / {study.maxMembers}명</span>
        <span>마감 {study.deadline.slice(0, 10)}</span>
      </div>
    </article>
  );
}
