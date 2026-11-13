import React, { useState } from 'react';
import type { StudySummary } from '../components/StudyCard';

export function StudyDetailPage({ study }: { study: StudySummary & { description: string } }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [intro, setIntro] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setModalOpen(false);
  };

  return (
    <article className="rounded-2xl border bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">{study.title}</h1>
        <button
          disabled={submitted || study.status === 'CLOSED'}
          onClick={() => setModalOpen(true)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-300"
        >
          {submitted ? '신청 완료' : '스터디 신청하기'}
        </button>
      </div>
      <p className="whitespace-pre-line text-sm leading-6 text-slate-700">{study.description}</p>
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={handleApply} className="w-full max-w-md rounded-xl bg-white p-6 space-y-4">
            <h2 className="text-lg font-semibold">참여 신청 메시지</h2>
            <textarea
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              rows={4}
              placeholder="가능한 요일과 간단한 자기소개를 적어주세요."
              className="w-full rounded-lg border p-3 text-sm"
              required
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border px-3 py-1.5 text-sm">
                취소
              </button>
              <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm text-white">
                신청 보내기
              </button>
            </div>
          </form>
        </div>
      )}
    </article>
  );
}
