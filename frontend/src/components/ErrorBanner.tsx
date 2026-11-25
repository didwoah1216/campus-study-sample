import React from 'react';

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
      <span>{message}</span>
      {onRetry && (
        <button onClick={onRetry} className="rounded-md bg-rose-600 px-3 py-1 text-xs font-semibold text-white">
          다시 시도
        </button>
      )}
    </div>
  );
}
