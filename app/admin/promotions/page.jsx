"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { api } from "@/lib/admin/api";
import Spinner from "@/components/admin/ui/Spinner";
import Drawer from "@/components/admin/ui/Drawer";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import ImageInput from "@/components/admin/ui/ImageInput";
import { Input, Textarea, Toggle } from "@/components/admin/ui/Field";
import { fmtDate } from "@/lib/admin/format";

const blank = { title: "", body: "", discount: "", startDate: "", endDate: "", image: "", active: true };

const isLive = (p) => {
  const today = new Date().toISOString().slice(0, 10);
  return p.active && (!p.startDate || p.startDate <= today) && (!p.endDate || p.endDate >= today);
};

export default function PromotionsPage() {
  const [rows, setRows] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(() => api.list("promotions").then(setRows), []);
  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    const { id, ...patch } = edit;
    if (id) await api.update("promotions", id, patch);
    else await api.create("promotions", patch);
    setEdit(null);
    load();
  };
  const doDelete = async () => {
    await api.remove("promotions", confirm.id);
    setConfirm(null);
    load();
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-sans text-sm text-muted">Active promotions appear automatically on the website.</p>
        <button className="admin-btn admin-btn-primary" onClick={() => setEdit({ ...blank })}>+ Create promotion</button>
      </div>

      {!rows ? (
        <Spinner label="Loading promotions" />
      ) : rows.length === 0 ? (
        <EmptyState title="No promotions yet" hint="Create a seasonal offer." />
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {rows.map((p) => {
            const isSvg = p.image?.toLowerCase().endsWith(".svg");
            const live = isLive(p);
            return (
              <div key={p.id} className="admin-panel flex overflow-hidden">
                <div className="relative w-40 shrink-0 bg-oat">
                  {p.image && <Image src={p.image} alt={p.title} fill unoptimized={isSvg} className="object-cover" sizes="160px" />}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg font-light text-espresso">{p.title}</h3>
                    <span className={`admin-chip ${live ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-700" : "border-clay/50 bg-bone text-muted"}`}>{live ? "Live" : "Off"}</span>
                  </div>
                  {p.discount && <p className="mt-0.5 font-sans text-sm font-medium text-gold">{p.discount}</p>}
                  <p className="mt-1 line-clamp-2 font-sans text-xs text-ink">{p.body}</p>
                  <p className="mt-2 font-sans text-[0.66rem] uppercase tracking-wide text-muted">{fmtDate(p.startDate)} — {fmtDate(p.endDate)}</p>
                  <div className="mt-auto flex justify-end gap-1.5 pt-3">
                    <button onClick={() => setEdit(p)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-gold hover:bg-bone">Edit</button>
                    <button onClick={() => setConfirm(p)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-rose hover:bg-rose/10">Delete</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Drawer
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "Edit promotion" : "Create promotion"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" onClick={save}>Save</button>
          </div>
        }
      >
        {edit && (
          <div className="space-y-4">
            <ImageInput label="Banner image" value={edit.image} onChange={(url) => setEdit({ ...edit, image: url })} />
            <Input label="Title" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} />
            <Input label="Discount / offer" value={edit.discount} onChange={(e) => setEdit({ ...edit, discount: e.target.value })} placeholder="15% off, Free add-on…" />
            <Textarea label="Description" value={edit.body} onChange={(e) => setEdit({ ...edit, body: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Start date" type="date" value={edit.startDate} onChange={(e) => setEdit({ ...edit, startDate: e.target.value })} />
              <Input label="End date" type="date" value={edit.endDate} onChange={(e) => setEdit({ ...edit, endDate: e.target.value })} />
            </div>
            <Toggle label="Active" checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} />
          </div>
        )}
      </Drawer>

      <ConfirmDialog open={!!confirm} title="Delete promotion?" onConfirm={doDelete} onCancel={() => setConfirm(null)} />
    </div>
  );
}
