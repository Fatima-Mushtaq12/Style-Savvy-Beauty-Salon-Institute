"use client";

import { useState } from "react";
import Image from "next/image";
import { api } from "@/lib/admin/api";

/* Image picker → uploads via /api/upload (Storage in live, data-URL in demo)
 * and returns the resulting URL through onChange.
 */
export default function ImageInput({ label = "Image", value, onChange }) {
  const [busy, setBusy] = useState(false);
  const isSvg = typeof value === "string" && value.toLowerCase().endsWith(".svg");

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(file);
      });
      const { url } = await api.upload(file.name, dataUrl);
      onChange(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <span className="admin-label">{label}</span>
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border border-clay/60 bg-bone">
          {value ? (
            <Image src={value} alt="" fill unoptimized={isSvg} className="object-cover" sizes="80px" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-[0.6rem] uppercase tracking-wider text-muted">
              None
            </span>
          )}
        </div>
        <label className="admin-btn admin-btn-ghost cursor-pointer">
          {busy ? "Uploading…" : value ? "Replace" : "Upload"}
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={busy} />
        </label>
      </div>
    </div>
  );
}
