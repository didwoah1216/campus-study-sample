import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-lg font-bold tracking-tight text-indigo-600">
          Campus Study
        </a>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <a href="/studies">스터디 목록</a>
          <a href="/mypage">마이페이지</a>
          <a href="/login" className="rounded-md bg-indigo-600 px-3 py-1.5 text-white">
            로그인
          </a>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
