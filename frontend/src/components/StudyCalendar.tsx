import React from 'react';

export interface CalendarEvent {
  studyId: number;
  title: string;
  date: string; // YYYY-MM-DD
  status: 'APPROVED' | 'PENDING';
}

export function calcDday(dateStr: string, today = new Date('2026-11-21')): string {
  const target = new Date(dateStr);
  const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'D-Day';
  if (diffDays > 0) return `D-${diffDays}`;
  return `D+${Math.abs(diffDays)}`;
}

export function StudyCalendar({ events }: { events: CalendarEvent[] }) {
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold">내 스터디 일정 캘린더</h2>
      <ul className="mt-4 divide-y">
        {sorted.map((ev) => (
          <li key={`${ev.studyId}-${ev.date}`} className="flex items-center justify-between py-3 text-sm">
            <div>
              <p className="font-medium text-slate-900">{ev.title}</p>
              <p className="text-xs text-slate-500">{ev.date}</p>
            </div>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
              {calcDday(ev.date)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
