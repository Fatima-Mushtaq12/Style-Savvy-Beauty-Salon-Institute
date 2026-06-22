"use client";

/* Labeled form controls for admin drawers. */

export function Input({ label, ...props }) {
  return (
    <label className="block">
      {label && <span className="admin-label">{label}</span>}
      <input className="admin-input" {...props} />
    </label>
  );
}

export function Textarea({ label, ...props }) {
  return (
    <label className="block">
      {label && <span className="admin-label">{label}</span>}
      <textarea className="admin-input resize-none" rows={3} {...props} />
    </label>
  );
}

export function Select({ label, options = [], ...props }) {
  return (
    <label className="block">
      {label && <span className="admin-label">{label}</span>}
      <select className="admin-input appearance-none" {...props}>
        {options.map((o) =>
          typeof o === "string" ? (
            <option key={o} value={o}>
              {o}
            </option>
          ) : (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          )
        )}
      </select>
    </label>
  );
}

export function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <span className="font-sans text-sm text-espresso">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${checked ? "bg-gold" : "bg-clay/70"}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-bone shadow transition-transform duration-300 ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`}
        />
      </button>
    </label>
  );
}
