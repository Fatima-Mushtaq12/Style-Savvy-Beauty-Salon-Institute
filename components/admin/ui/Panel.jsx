"use client";

/* Titled content panel (used for charts, lists, sections within a page). */
export default function Panel({ title, subtitle, action, children, className = "", bodyClass = "p-5" }) {
  return (
    <section className={`admin-panel ${className}`}>
      {(title || action) && (
        <header className="flex items-center justify-between gap-4 border-b border-clay/40 px-5 py-4">
          <div>
            {title && <h3 className="font-serif text-lg font-light text-espresso">{title}</h3>}
            {subtitle && <p className="mt-0.5 font-sans text-xs text-muted">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={bodyClass}>{children}</div>
    </section>
  );
}
