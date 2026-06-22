"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { api } from "@/lib/admin/api";
import Spinner from "@/components/admin/ui/Spinner";
import Drawer from "@/components/admin/ui/Drawer";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import ImageInput from "@/components/admin/ui/ImageInput";
import { Input, Textarea, Select } from "@/components/admin/ui/Field";
import { initials } from "@/lib/admin/format";

const blank = { quote: "", name: "", service: "", photo: "", rating: 5 };

export default function TestimonialsPage() {
  const [rows, setRows] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(() => api.list("testimonials").then(setRows), []);
  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    const { id, ...patch } = edit;
    if (id) await api.update("testimonials", id, patch);
    else await api.create("testimonials", { ...patch, order: rows.length });
    setEdit(null);
    load();
  };
  const doDelete = async () => {
    await api.remove("testimonials", confirm.id);
    setConfirm(null);
    load();
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-sans text-sm text-muted">Reviews shown on the website.</p>
        <button className="admin-btn admin-btn-primary" onClick={() => setEdit({ ...blank })}>+ Add review</button>
      </div>

      {!rows ? (
        <Spinner label="Loading testimonials" />
      ) : rows.length === 0 ? (
        <EmptyState title="No reviews yet" hint="Add your first client testimonial." />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((t) => {
            const isSvg = t.photo?.toLowerCase().endsWith(".svg");
            return (
              <div key={t.id} className="admin-panel flex flex-col p-5">
                <span className="font-serif text-3xl leading-none text-champagne">“</span>
                <p className="mt-1 flex-1 font-serif text-base italic text-espresso">{t.quote}</p>
                <div className="mt-4 flex items-center gap-3 border-t border-clay/30 pt-4">
                  <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-blush/60 font-sans text-xs text-espresso">
                    {t.photo ? <Image src={t.photo} alt={t.name} width={36} height={36} unoptimized={isSvg} className="h-full w-full object-cover" /> : initials(t.name)}
                  </span>
                  <div className="flex-1">
                    <p className="font-sans text-sm font-medium text-espresso">{t.name}</p>
                    <p className="font-sans text-xs text-muted">{t.service}</p>
                  </div>
                  <span className="font-sans text-xs text-gold">{"★".repeat(t.rating || 5)}</span>
                </div>
                <div className="mt-3 flex justify-end gap-1.5">
                  <button onClick={() => setEdit(t)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-gold hover:bg-bone">Edit</button>
                  <button onClick={() => setConfirm(t)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-rose hover:bg-rose/10">Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Drawer
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "Edit review" : "Add review"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" onClick={save}>Save</button>
          </div>
        }
      >
        {edit && (
          <div className="space-y-4">
            <Textarea label="Quote" rows={4} value={edit.quote} onChange={(e) => setEdit({ ...edit, quote: e.target.value })} />
            <Input label="Client name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
            <Input label="Service" value={edit.service} onChange={(e) => setEdit({ ...edit, service: e.target.value })} />
            <Select label="Rating" value={String(edit.rating)} options={[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: "★".repeat(n) }))} onChange={(e) => setEdit({ ...edit, rating: Number(e.target.value) })} />
            <ImageInput label="Customer photo (optional)" value={edit.photo} onChange={(url) => setEdit({ ...edit, photo: url })} />
          </div>
        )}
      </Drawer>

      <ConfirmDialog open={!!confirm} title="Delete review?" onConfirm={doDelete} onCancel={() => setConfirm(null)} />
    </div>
  );
}
