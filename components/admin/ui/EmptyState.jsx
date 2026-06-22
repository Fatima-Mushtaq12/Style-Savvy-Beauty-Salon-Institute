"use client";

export default function EmptyState({ title = "Nothing here yet", hint, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-clay/60 text-gold">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </span>
      <p className="font-serif text-lg text-espresso">{title}</p>
      {hint && <p className="max-w-sm font-sans text-sm text-muted">{hint}</p>}
      {action}
    </div>
  );
}
