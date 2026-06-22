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

const PLATFORMS = [
  { value: "instagram", label: "Instagram Reel" },
  { value: "tiktok", label: "TikTok" },
  { value: "facebook", label: "Facebook Video" },
];
const blank = { title: "", platform: "instagram", url: "", poster: "" };

export default function VideosPage() {
  const [rows, setRows] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(() => api.list("videos").then(setRows), []);
  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    const { id, ...patch } = edit;
    if (id) await api.update("videos", id, patch);
    else await api.create("videos", { ...patch, order: rows.length });
    setEdit(null);
    load();
  };
  const doDelete = async () => {
    await api.remove("videos", confirm.id);
    setConfirm(null);
    load();
  };

  const valid = edit && /^https?:\/\//.test(edit.url || "");

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl font-sans text-sm text-muted">
          Paste links to your Instagram, TikTok or Facebook posts. <span className="text-espresso">No video files are stored</span> — clicking a card on the website opens the original post.
        </p>
        <button className="admin-btn admin-btn-primary shrink-0" onClick={() => setEdit({ ...blank })}>+ Add video link</button>
      </div>

      {!rows ? (
        <Spinner label="Loading videos" />
      ) : rows.length === 0 ? (
        <EmptyState title="No video links yet" hint="Add an Instagram/TikTok/Facebook URL." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((v) => {
            const isSvg = v.poster?.toLowerCase().endsWith(".svg");
            return (
              <div key={v.id} className="admin-panel overflow-hidden">
                <div className="relative aspect-video overflow-hidden bg-oat">
                  {v.poster && <Image src={v.poster} alt={v.title} fill unoptimized={isSvg} className="object-cover" sizes="33vw" />}
                  <span className="absolute left-3 top-3 admin-chip border-bone/30 bg-noir/60 text-champagne">{PLATFORMS.find((p) => p.value === v.platform)?.label || v.platform}</span>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex items-center justify-center" aria-label="Open original post">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/60 bg-noir/30 text-bone backdrop-blur-sm">▶</span>
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-serif text-base text-espresso">{v.title}</p>
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="block truncate font-sans text-xs text-gold hover:underline">{v.url}</a>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button onClick={() => setEdit(v)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-gold hover:bg-bone">Edit</button>
                    <button onClick={() => setConfirm(v)} className="rounded px-2 py-1 font-sans text-[0.66rem] uppercase tracking-wide text-rose hover:bg-rose/10">Del</button>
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
        title={edit?.id ? "Edit video link" : "Add video link"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary disabled:opacity-50" disabled={!valid} onClick={save}>Save</button>
          </div>
        }
      >
        {edit && (
          <div className="space-y-4">
            <Select label="Platform" value={edit.platform} options={PLATFORMS} onChange={(e) => setEdit({ ...edit, platform: e.target.value })} />
            <Input label="Title" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} />
            <Input label="Post URL" value={edit.url} onChange={(e) => setEdit({ ...edit, url: e.target.value })} placeholder="https://instagram.com/reel/…" />
            {!valid && edit.url ? <p className="font-sans text-xs text-rose">Enter a valid URL starting with http(s)://</p> : null}
            <ImageInput label="Poster image (thumbnail)" value={edit.poster} onChange={(url) => setEdit({ ...edit, poster: url })} />
          </div>
        )}
      </Drawer>

      <ConfirmDialog open={!!confirm} title="Remove video link?" message="The video card will be removed from the website." onConfirm={doDelete} onCancel={() => setConfirm(null)} />
    </div>
  );
}
