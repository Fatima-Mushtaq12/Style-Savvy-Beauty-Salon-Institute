"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/admin/api";
import Panel from "@/components/admin/ui/Panel";
import DataTable from "@/components/admin/ui/DataTable";
import Drawer from "@/components/admin/ui/Drawer";
import Spinner from "@/components/admin/ui/Spinner";
import Toolbar from "@/components/admin/ui/Toolbar";
import { Input, Select, Textarea } from "@/components/admin/ui/Field";
import { STATUS_META, fmtDate } from "@/lib/admin/format";

const STATUSES = ["pending", "approved", "completed", "cancelled", "rejected"];

export default function AppointmentsPage() {
  const [rows, setRows] = useState(null);
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [service, setService] = useState("all");
  const [date, setDate] = useState("");
  const [editing, setEditing] = useState(null);

  const load = useCallback(() => {
    api.list("appointments", { search, status, service, date }).then(setRows);
  }, [search, status, service, date]);

  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    api.list("services").then(setServices);
  }, []);

  const setStatusOf = async (row, next) => {
    await api.update("appointments", row.id, { status: next });
    load();
  };

  const saveEdit = async () => {
    const { id, ...patch } = editing;
    if (id) await api.update("appointments", id, patch);
    else await api.create("appointments", { ...patch, status: patch.status || "pending" });
    setEditing(null);
    load();
  };

  const serviceOptions = useMemo(
    () => [{ value: "all", label: "All services" }, ...services.map((s) => ({ value: s.name, label: s.name }))],
    [services]
  );

  const columns = [
    { key: "customerName", header: "Customer", render: (r) => (
      <div>
        <p className="font-medium text-espresso">{r.customerName}</p>
        <p className="font-sans text-xs text-muted">{r.phone}</p>
      </div>
    )},
    { key: "service", header: "Service", hideOnMobile: true },
    { key: "date", header: "Date", render: (r) => <span>{fmtDate(r.date)}<span className="block text-xs text-muted">{r.time}</span></span> },
    { key: "status", header: "Status", render: (r) => <span className={`admin-chip ${STATUS_META[r.status]?.cls}`}>{STATUS_META[r.status]?.label || r.status}</span> },
  ];

  const ActionBtn = ({ onClick, children, tone = "ghost" }) => (
    <button onClick={onClick} className={`rounded px-2 py-1 font-sans text-[0.68rem] uppercase tracking-wide ${tone === "danger" ? "text-rose hover:bg-rose/10" : "text-gold hover:bg-bone"}`}>
      {children}
    </button>
  );

  return (
    <div>
      <Toolbar
        search={search}
        onSearch={setSearch}
        filters={[
          { key: "status", value: status, onChange: setStatus, options: [{ value: "all", label: "All statuses" }, ...STATUSES.map((s) => ({ value: s, label: STATUS_META[s]?.label || s }))] },
          { key: "service", value: service, onChange: setService, options: serviceOptions },
        ]}
        action={
          <div className="flex items-center gap-3">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="admin-input w-auto" />
            <button className="admin-btn admin-btn-primary" onClick={() => setEditing({ customerName: "", phone: "", service: services[0]?.name || "", date: "", time: "", notes: "", status: "pending" })}>
              + New
            </button>
          </div>
        }
      />

      <Panel bodyClass="p-0">
        {!rows ? (
          <Spinner label="Loading appointments" />
        ) : (
          <DataTable
            columns={columns}
            rows={rows}
            onRowClick={(r) => setEditing(r)}
            actions={(r) => (
              <>
                {r.status === "pending" && <ActionBtn onClick={() => setStatusOf(r, "approved")}>Approve</ActionBtn>}
                {r.status === "pending" && <ActionBtn tone="danger" onClick={() => setStatusOf(r, "rejected")}>Reject</ActionBtn>}
                {r.status === "approved" && <ActionBtn onClick={() => setStatusOf(r, "completed")}>Complete</ActionBtn>}
                {["pending", "approved"].includes(r.status) && <ActionBtn tone="danger" onClick={() => setStatusOf(r, "cancelled")}>Cancel</ActionBtn>}
              </>
            )}
          />
        )}
      </Panel>

      <Drawer
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? "Appointment" : "New appointment"}
        subtitle={editing?.id ? editing.customerName : "Create a booking manually"}
        footer={
          <div className="flex justify-end gap-3">
            <button className="admin-btn admin-btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" onClick={saveEdit}>Save</button>
          </div>
        }
      >
        {editing && (
          <div className="space-y-4">
            <Input label="Customer name" value={editing.customerName} onChange={(e) => setEditing({ ...editing, customerName: e.target.value })} />
            <Input label="Phone" value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} />
            <Select label="Service" value={editing.service} options={services.map((s) => s.name)} onChange={(e) => setEditing({ ...editing, service: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Date" type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
              <Input label="Time" type="time" value={editing.time} onChange={(e) => setEditing({ ...editing, time: e.target.value })} />
            </div>
            <Select label="Status" value={editing.status} options={STATUSES.map((s) => ({ value: s, label: STATUS_META[s]?.label || s }))} onChange={(e) => setEditing({ ...editing, status: e.target.value })} />
            <Textarea label="Notes" value={editing.notes} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} />
          </div>
        )}
      </Drawer>
    </div>
  );
}
