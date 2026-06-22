"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/admin/api";
import { useAuth } from "@/lib/admin/AuthProvider";
import Panel from "@/components/admin/ui/Panel";
import Spinner from "@/components/admin/ui/Spinner";
import ImageInput from "@/components/admin/ui/ImageInput";
import { Input } from "@/components/admin/ui/Field";

export default function SettingsPage() {
  const { demo } = useAuth();
  const [s, setS] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState("");

  const importStarter = async () => {
    setSeeding(true);
    setSeedMsg("");
    try {
      await api.seed();
      setSeedMsg("Starter content imported.");
    } catch (e) {
      setSeedMsg(e.message);
    } finally {
      setSeeding(false);
    }
  };

  useEffect(() => {
    api.list("settings").then((rows) => setS(rows[0] || { id: "main", hours: [], social: {} }));
  }, []);

  const set = (k, v) => setS((p) => ({ ...p, [k]: v }));
  const setSocial = (k, v) => setS((p) => ({ ...p, social: { ...p.social, [k]: v } }));
  const setHour = (i, k, v) => setS((p) => ({ ...p, hours: p.hours.map((h, j) => (j === i ? { ...h, [k]: v } : h)) }));
  const addHour = () => setS((p) => ({ ...p, hours: [...(p.hours || []), { day: "", time: "" }] }));
  const removeHour = (i) => setS((p) => ({ ...p, hours: p.hours.filter((_, j) => j !== i) }));

  const save = async () => {
    setSaving(true);
    setSaved(false);
    const { id, ...patch } = s;
    await api.update("settings", id || "main", patch);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (!s) return <Spinner label="Loading settings" />;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Brand">
          <div className="space-y-4">
            <Input label="Salon name" value={s.name || ""} onChange={(e) => set("name", e.target.value)} />
            <Input label="Tagline" value={s.tagline || ""} onChange={(e) => set("tagline", e.target.value)} />
            <ImageInput label="Logo" value={s.logo} onChange={(url) => set("logo", url)} />
            <ImageInput label="Hero banner image" value={s.heroImage} onChange={(url) => set("heroImage", url)} />
            <Input label="Hero headline" value={s.heroHeadline || ""} onChange={(e) => set("heroHeadline", e.target.value)} />
          </div>
        </Panel>

        <Panel title="Contact">
          <div className="space-y-4">
            <Input label="Address" value={s.address || ""} onChange={(e) => set("address", e.target.value)} />
            <Input label="Phone" value={s.phone || ""} onChange={(e) => set("phone", e.target.value)} />
            <Input label="WhatsApp (digits + country code)" value={s.whatsapp || ""} onChange={(e) => set("whatsapp", e.target.value)} placeholder="923001234567" />
            <Input label="Email" value={s.email || ""} onChange={(e) => set("email", e.target.value)} />
          </div>
        </Panel>

        <Panel title="Business hours" action={<button onClick={addHour} className="font-sans text-xs uppercase tracking-wide text-gold hover:text-espresso">+ Add row</button>}>
          <div className="space-y-3">
            {(s.hours || []).map((h, i) => (
              <div key={i} className="flex items-end gap-2">
                <Input label={i === 0 ? "Day" : undefined} value={h.day} onChange={(e) => setHour(i, "day", e.target.value)} />
                <Input label={i === 0 ? "Time" : undefined} value={h.time} onChange={(e) => setHour(i, "time", e.target.value)} />
                <button onClick={() => removeHour(i)} className="mb-1 rounded px-2 py-2 text-rose hover:bg-rose/10" aria-label="Remove">✕</button>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Social links">
          <div className="space-y-4">
            <Input label="Instagram" value={s.social?.instagram || ""} onChange={(e) => setSocial("instagram", e.target.value)} />
            <Input label="Facebook" value={s.social?.facebook || ""} onChange={(e) => setSocial("facebook", e.target.value)} />
            <Input label="TikTok" value={s.social?.tiktok || ""} onChange={(e) => setSocial("tiktok", e.target.value)} />
            <Input label="Google Business" value={s.social?.google || ""} onChange={(e) => setSocial("google", e.target.value)} />
          </div>
        </Panel>
      </div>

      {!demo && (
        <Panel title="Starter content" subtitle="Import the demo content into Firestore (only fills empty collections)">
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={importStarter} disabled={seeding} className="admin-btn admin-btn-ghost disabled:opacity-60">
              {seeding ? "Importing…" : "Import starter content"}
            </button>
            {seedMsg && <span className="font-sans text-sm text-muted">{seedMsg}</span>}
          </div>
        </Panel>
      )}

      <div className="flex items-center justify-end gap-4">
        {saved && <span className="font-sans text-sm text-emerald-600">✓ Saved</span>}
        <button onClick={save} disabled={saving} className="admin-btn admin-btn-primary px-8 disabled:opacity-60">
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </div>
  );
}
