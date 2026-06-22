"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { api } from "@/lib/admin/api";
import Spinner from "@/components/admin/ui/Spinner";
import Drawer from "@/components/admin/ui/Drawer";
import Toolbar from "@/components/admin/ui/Toolbar";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import EmptyState from "@/components/admin/ui/EmptyState";
import ImageInput from "@/components/admin/ui/ImageInput";
import { Input, Textarea, Toggle } from "@/components/admin/ui/Field";

const blank = { name: "", category: "", price: "", duration: "", descriptor: "", image: "", active: true };

export default function ServicesPage() {
  const [rows, setRows] = useState(null);
  const [search, setSearch] = useState("");
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(() => api.list("services", { search }).then(setRows), [search]);
  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    const { id, ...patch } = edit;
    if (id) await api.update("services", id, patch);
    else await api.create("services", patch);
    setEdit(null);
    load();
  };
  const doDelete = async () => {
    await api.remove("services", confirm.id);
    setConfirm(null);
    load();
  };

  return (
    <div>
      <Toolbar search={search} onSearch={setSearch} action={<button className="admin-btn admin-btn-primary" onClick={() => setEdit({ ...blank })}>+ Add service</button>} />

      {!rows ? (
        <Spinner label="Loading services" />
      ) : rows.length === 0 ? (
        <EmptyState title="No services yet" hint="Add your first treatment to display it on the website." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((s) => {
            const isSvg = s.image?.toLowerCase().endsWith(".svg");
            return (
              <div key={s.id} className="admin-panel group overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden bg-oat">
                  {s.image && <Image src={s.image} alt={s.name} fill unoptimized={isSvg} className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />}
                  {!s.active && <span className="absolute left-3 top-3 admin-chip border-rose/40 bg-rose/15 text-rose">Hidden</span>}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-lg font-light text-espresso">{s.name}</h3>
                      <p className="font-sans text-[0.66rem] uppercase tracking-[0.14em] text-muted">{s.category}</p>
                    </div>
                    <span className="font-serif text-base text-gold">{s.price}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 font-sans text-xs text-ink">{s.descriptor}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-clay/30 pt-3">
                    <span className="font-sans text-xs text-muted">{s.duration}</span>
                    <div className="flex gap-1.5">
                      <button onClick={() => setEdit(s)} className="rounded px-2 py-1 font-sans text-[0.68rem] uppercase tracking-wide text-gold hover:bg-bone">Edit</button>
                      <button onClick={() => setConfirm(s)} className="rounded px-2 py-1 font-sans text-[0.68rem] uppercase tracking-wide text-rose hover:bg-rose/10">Delete</button>
                    </div>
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
        title={edit?.id ? "Edit service" : "Add service"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" onClick={save}>Save</button>
          </div>
        }
      >
        {edit && (
          <div className="space-y-4">
            <ImageInput label="Service image" value={edit.image} onChange={(url) => setEdit({ ...edit, image: url })} />
            <Input label="Name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Category" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })} />
              <Input label="Duration" value={edit.duration} onChange={(e) => setEdit({ ...edit, duration: e.target.value })} placeholder="60 min" />
            </div>
            <Input label="Price" value={edit.price} onChange={(e) => setEdit({ ...edit, price: e.target.value, priceValue: Number(String(e.target.value).replace(/[^\d]/g, "")) || 0 })} placeholder="from $120" />
            <Textarea label="Description" value={edit.descriptor} onChange={(e) => setEdit({ ...edit, descriptor: e.target.value })} />
            <Toggle label="Visible on website" checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} />
          </div>
        )}
      </Drawer>

      <ConfirmDialog open={!!confirm} title="Delete service?" message={`${confirm?.name} will be removed from the website.`} onConfirm={doDelete} onCancel={() => setConfirm(null)} />
    </div>
  );
}
