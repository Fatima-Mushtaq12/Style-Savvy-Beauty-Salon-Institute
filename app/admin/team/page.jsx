"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { api } from "@/lib/admin/api";
import Spinner from "@/components/admin/ui/Spinner";
import Drawer from "@/components/admin/ui/Drawer";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import ImageInput from "@/components/admin/ui/ImageInput";
import { Input, Textarea } from "@/components/admin/ui/Field";

const blank = { name: "", role: "", experience: "", specialty: "", bio: "", image: "" };

export default function TeamPage() {
  const [rows, setRows] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(() => api.list("team").then(setRows), []);
  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    const { id, ...patch } = edit;
    if (id) await api.update("team", id, patch);
    else await api.create("team", { ...patch, order: rows.length });
    setEdit(null);
    load();
  };
  const doDelete = async () => {
    await api.remove("team", confirm.id);
    setConfirm(null);
    load();
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-sans text-sm text-muted">Your artists, shown on the website.</p>
        <button className="admin-btn admin-btn-primary" onClick={() => setEdit({ ...blank })}>+ Add member</button>
      </div>

      {!rows ? (
        <Spinner label="Loading team" />
      ) : rows.length === 0 ? (
        <EmptyState title="No team members yet" hint="Add your first artist." />
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {rows.map((m) => {
            const isSvg = m.image?.toLowerCase().endsWith(".svg");
            return (
              <div key={m.id} className="admin-panel group overflow-hidden">
                <div className="relative aspect-[3/4] overflow-hidden bg-oat">
                  {m.image && <Image src={m.image} alt={m.name} fill unoptimized={isSvg} className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="25vw" />}
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-light text-espresso">{m.name}</h3>
                  <p className="font-sans text-[0.66rem] uppercase tracking-[0.14em] text-muted">{m.role}</p>
                  <p className="mt-2 font-sans text-xs text-ink">{m.specialty}</p>
                  <p className="mt-1 font-sans text-xs text-gold">{m.experience}</p>
                  <div className="mt-3 flex justify-end gap-1.5 border-t border-clay/30 pt-3">
                    <button onClick={() => setEdit(m)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-gold hover:bg-bone">Edit</button>
                    <button onClick={() => setConfirm(m)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-rose hover:bg-rose/10">Del</button>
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
        title={edit?.id ? "Edit member" : "Add member"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" onClick={save}>Save</button>
          </div>
        }
      >
        {edit && (
          <div className="space-y-4">
            <ImageInput label="Photo" value={edit.image} onChange={(url) => setEdit({ ...edit, image: url })} />
            <Input label="Name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
            <Input label="Designation / role" value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value })} />
            <Input label="Experience" value={edit.experience} onChange={(e) => setEdit({ ...edit, experience: e.target.value })} placeholder="9 years" />
            <Input label="Specialization" value={edit.specialty} onChange={(e) => setEdit({ ...edit, specialty: e.target.value })} />
            <Textarea label="Short bio" value={edit.bio} onChange={(e) => setEdit({ ...edit, bio: e.target.value })} />
          </div>
        )}
      </Drawer>

      <ConfirmDialog open={!!confirm} title="Remove team member?" onConfirm={doDelete} onCancel={() => setConfirm(null)} />
    </div>
  );
}
