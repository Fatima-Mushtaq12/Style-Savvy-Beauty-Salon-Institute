"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { api } from "@/lib/admin/api";
import Spinner from "@/components/admin/ui/Spinner";
import Drawer from "@/components/admin/ui/Drawer";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import ImageInput from "@/components/admin/ui/ImageInput";
import { Input, Select } from "@/components/admin/ui/Field";

const SIZES = [
  { value: "std", label: "Standard" },
  { value: "tall", label: "Tall" },
  { value: "wide", label: "Wide" },
];
const blank = { src: "", alt: "", category: "", size: "std", featured: false };

export default function GalleryPage() {
  const [rows, setRows] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(() => api.list("gallery").then(setRows), []);
  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    const { id, ...patch } = edit;
    if (id) await api.update("gallery", id, patch);
    else await api.create("gallery", { ...patch, order: rows.length });
    setEdit(null);
    load();
  };
  const toggleFeatured = async (item) => {
    await api.update("gallery", item.id, { featured: !item.featured });
    load();
  };
  const move = async (index, dir) => {
    const j = index + dir;
    if (j < 0 || j >= rows.length) return;
    const a = rows[index];
    const b = rows[j];
    await Promise.all([
      api.update("gallery", a.id, { order: b.order ?? j }),
      api.update("gallery", b.id, { order: a.order ?? index }),
    ]);
    load();
  };
  const doDelete = async () => {
    await api.remove("gallery", confirm.id);
    setConfirm(null);
    load();
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-sans text-sm text-muted">Images appear in the website gallery. Mark favorites as <span className="text-gold">Featured</span>.</p>
        <button className="admin-btn admin-btn-primary" onClick={() => setEdit({ ...blank })}>+ Upload image</button>
      </div>

      {!rows ? (
        <Spinner label="Loading gallery" />
      ) : rows.length === 0 ? (
        <EmptyState title="No images yet" hint="Upload your first portfolio image." />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {rows.map((g, i) => {
            const isSvg = g.src?.toLowerCase().endsWith(".svg");
            return (
              <div key={g.id} className="admin-panel group relative overflow-hidden">
                <div className="relative aspect-square overflow-hidden bg-oat">
                  {g.src && <Image src={g.src} alt={g.alt} fill unoptimized={isSvg} className="object-cover" sizes="25vw" />}
                  {g.featured && <span className="absolute left-2 top-2 admin-chip border-champagne/50 bg-noir/60 text-champagne">★ Featured</span>}
                  <div className="absolute inset-0 flex items-end justify-between gap-1 bg-gradient-to-t from-noir/70 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="flex gap-1">
                      <button onClick={() => move(i, -1)} className="rounded bg-bone/90 px-1.5 py-0.5 text-xs text-espresso" aria-label="Move left">←</button>
                      <button onClick={() => move(i, 1)} className="rounded bg-bone/90 px-1.5 py-0.5 text-xs text-espresso" aria-label="Move right">→</button>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => setEdit(g)} className="rounded bg-bone/90 px-1.5 py-0.5 text-[0.6rem] uppercase text-gold">Edit</button>
                      <button onClick={() => setConfirm(g)} className="rounded bg-bone/90 px-1.5 py-0.5 text-[0.6rem] uppercase text-rose">Del</button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="truncate font-sans text-xs text-espresso">{g.category}</span>
                  <button onClick={() => toggleFeatured(g)} className={`text-sm ${g.featured ? "text-champagne" : "text-clay hover:text-gold"}`} aria-label="Toggle featured">★</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Drawer
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "Edit image" : "Upload image"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" onClick={save}>Save</button>
          </div>
        }
      >
        {edit && (
          <div className="space-y-4">
            <ImageInput label="Image" value={edit.src} onChange={(url) => setEdit({ ...edit, src: url })} />
            <Input label="Alt text (accessibility / SEO)" value={edit.alt} onChange={(e) => setEdit({ ...edit, alt: e.target.value })} />
            <Input label="Category" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })} placeholder="Hair, Makeup…" />
            <Select label="Tile size" value={edit.size} options={SIZES} onChange={(e) => setEdit({ ...edit, size: e.target.value })} />
          </div>
        )}
      </Drawer>

      <ConfirmDialog open={!!confirm} title="Delete image?" message="This image will be removed from the website gallery." onConfirm={doDelete} onCancel={() => setConfirm(null)} />
    </div>
  );
}
