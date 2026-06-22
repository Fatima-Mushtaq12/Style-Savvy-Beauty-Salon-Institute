"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/admin/api";
import Panel from "@/components/admin/ui/Panel";
import DataTable from "@/components/admin/ui/DataTable";
import Drawer from "@/components/admin/ui/Drawer";
import Spinner from "@/components/admin/ui/Spinner";
import Toolbar from "@/components/admin/ui/Toolbar";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import { Input } from "@/components/admin/ui/Field";
import { fmtDate, initials, STATUS_META } from "@/lib/admin/format";

export default function CustomersPage() {
  const [rows, setRows] = useState(null);
  const [search, setSearch] = useState("");
  const [profile, setProfile] = useState(null); // viewing
  const [edit, setEdit] = useState(null); // editing form
  const [history, setHistory] = useState([]);
  const [confirm, setConfirm] = useState(null);

  const load = useCallback(() => api.list("customers", { search }).then(setRows), [search]);
  useEffect(() => {
    load();
  }, [load]);

  const openProfile = async (c) => {
    setProfile(c);
    const appts = await api.list("appointments", { search: c.name });
    setHistory(appts.filter((a) => a.customerName === c.name));
  };

  const save = async () => {
    const { id, ...patch } = edit;
    if (id) await api.update("customers", id, patch);
    else await api.create("customers", { ...patch, totalVisits: 0, returning: false });
    setEdit(null);
    load();
  };

  const doDelete = async () => {
    await api.remove("customers", confirm.id);
    setConfirm(null);
    setProfile(null);
    load();
  };

  const columns = [
    { key: "name", header: "Customer", render: (c) => (
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush/60 font-sans text-xs font-medium text-espresso">{initials(c.name)}</span>
        <div>
          <p className="font-medium text-espresso">{c.name}{c.tags?.length ? <span className="ml-2 admin-chip border-champagne/40 bg-champagne/10 text-gold">{c.tags[0]}</span> : null}</p>
          <p className="font-sans text-xs text-muted">{c.phone}</p>
        </div>
      </div>
    )},
    { key: "favoriteService", header: "Favorite", hideOnMobile: true },
    { key: "totalVisits", header: "Visits", render: (c) => <span className="font-medium">{c.totalVisits}</span> },
    { key: "lastVisit", header: "Last visit", hideOnMobile: true, render: (c) => fmtDate(c.lastVisit) },
  ];

  return (
    <div>
      <Toolbar
        search={search}
        onSearch={setSearch}
        action={<button className="admin-btn admin-btn-primary" onClick={() => setEdit({ name: "", phone: "", email: "", favoriteService: "", lastVisit: "" })}>+ Add customer</button>}
      />

      <Panel bodyClass="p-0">
        {!rows ? <Spinner label="Loading customers" /> : (
          <DataTable
            columns={columns}
            rows={rows}
            onRowClick={openProfile}
            actions={(c) => (
              <>
                <button onClick={() => setEdit(c)} className="rounded px-2 py-1 font-sans text-[0.68rem] uppercase tracking-wide text-gold hover:bg-bone">Edit</button>
                <button onClick={() => setConfirm(c)} className="rounded px-2 py-1 font-sans text-[0.68rem] uppercase tracking-wide text-rose hover:bg-rose/10">Delete</button>
              </>
            )}
          />
        )}
      </Panel>

      {/* Profile drawer */}
      <Drawer
        open={!!profile}
        onClose={() => setProfile(null)}
        title={profile?.name}
        subtitle={profile?.email}
        footer={
          <div className="flex justify-between">
            <button className="admin-btn admin-btn-danger" onClick={() => setConfirm(profile)}>Delete</button>
            <button className="admin-btn admin-btn-primary" onClick={() => { setEdit(profile); setProfile(null); }}>Edit</button>
          </div>
        }
      >
        {profile && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-3">
              {[["Total visits", profile.totalVisits], ["Last visit", fmtDate(profile.lastVisit)], ["Type", profile.returning ? "Returning" : "New"]].map(([l, v]) => (
                <div key={l} className="rounded-md border border-clay/50 bg-card p-3">
                  <p className="font-sans text-[0.62rem] uppercase tracking-[0.12em] text-muted">{l}</p>
                  <p className="mt-1 font-serif text-lg text-espresso">{v}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="admin-label">Contact</p>
              <p className="font-sans text-sm text-espresso">{profile.phone}</p>
              <p className="font-sans text-sm text-espresso">{profile.email}</p>
            </div>
            <div>
              <p className="admin-label">Favorite service</p>
              <p className="font-sans text-sm text-espresso">{profile.favoriteService || "—"}</p>
            </div>
            <div>
              <p className="admin-label">Appointment history</p>
              {history.length ? (
                <ul className="divide-y divide-clay/30">
                  {history.map((a) => (
                    <li key={a.id} className="flex items-center justify-between py-2.5">
                      <div>
                        <p className="font-sans text-sm text-espresso">{a.service}</p>
                        <p className="font-sans text-xs text-muted">{fmtDate(a.date)} · {a.time}</p>
                      </div>
                      <span className={`admin-chip ${STATUS_META[a.status]?.cls}`}>{STATUS_META[a.status]?.label}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-sans text-sm text-muted">No appointments yet.</p>
              )}
            </div>
          </div>
        )}
      </Drawer>

      {/* Edit/create drawer */}
      <Drawer
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "Edit customer" : "Add customer"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEdit(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" onClick={save}>Save</button>
          </div>
        }
      >
        {edit && (
          <div className="space-y-4">
            <Input label="Full name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
            <Input label="Phone" value={edit.phone} onChange={(e) => setEdit({ ...edit, phone: e.target.value })} />
            <Input label="Email" type="email" value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value })} />
            <Input label="Favorite service" value={edit.favoriteService} onChange={(e) => setEdit({ ...edit, favoriteService: e.target.value })} />
            <Input label="Last visit" type="date" value={edit.lastVisit} onChange={(e) => setEdit({ ...edit, lastVisit: e.target.value })} />
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={!!confirm}
        title="Delete customer?"
        message={`${confirm?.name} will be permanently removed.`}
        onConfirm={doDelete}
        onCancel={() => setConfirm(null)}
      />
    </div>
  );
}
