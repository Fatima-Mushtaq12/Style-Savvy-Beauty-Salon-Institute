"use client";

import { useState } from "react";
import { salon } from "@/data/salon-data";
import { waLink, mailLink, telLink } from "@/lib/links";
import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";

function Field({ label, children, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="group block">
      <span className="font-sans text-[0.68rem] uppercase tracking-[0.16em] text-muted">{label}</span>
      <div className="mt-2 border-b border-clay transition-colors duration-300 focus-within:border-champagne">
        {children}
      </div>
    </label>
  );
}

const inputCls =
  "w-full bg-transparent py-2 font-sans text-espresso placeholder-muted/60 outline-none";

export default function Booking() {
  const { booking, contact, brand } = salon;
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: booking.services[0] || "",
    date: "",
    time: "",
    notes: "",
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const buildMessage = () => {
    const lines = [
      `Hello ${brand.name}, I'd like to request an appointment.`,
      ``,
      `• Name: ${form.name || "—"}`,
      `• Phone: ${form.phone || "—"}`,
      `• Service: ${form.service || "—"}`,
      `• Preferred date: ${form.date || "—"}`,
      `• Preferred time: ${form.time || "—"}`,
      form.notes ? `• Notes: ${form.notes}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const submitWhatsApp = (e) => {
    e.preventDefault();
    window.open(waLink(contact.whatsapp, buildMessage()), "_blank", "noopener,noreferrer");
  };

  const submitEmail = () => {
    window.location.href = mailLink(contact.email, `Appointment request — ${form.name || "New client"}`, buildMessage());
  };

  return (
    <section id="booking" className="section bg-bone">
      <div className="container-lux grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left — invitation */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="section-number">06</span>
          </Reveal>
          <Reveal delay={0.05} className="mt-4">
            <Eyebrow>{booking.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif font-light leading-tight text-espresso" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)" }}>
              {booking.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-pretty text-ink">{booking.body}</p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-10 space-y-3">
              <a href={telLink(contact.phone)} className="link-underline block font-serif text-xl text-espresso">
                {contact.phone}
              </a>
              {contact.email && (
                <a href={mailLink(contact.email)} className="link-underline block font-sans text-sm tracking-wide text-ink">
                  {contact.email}
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* Right — form */}
        <Reveal delay={0.1} y={36} className="lg:col-span-7">
          <form onSubmit={submitWhatsApp} className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Your name" htmlFor="bk-name">
                <input id="bk-name" required value={form.name} onChange={set("name")} placeholder="Full name" className={inputCls} />
              </Field>
            </div>

            <Field label="Phone / WhatsApp" htmlFor="bk-phone">
              <input id="bk-phone" required inputMode="tel" value={form.phone} onChange={set("phone")} placeholder="+92 300 0000000" className={inputCls} />
            </Field>

            <Field label="Service" htmlFor="bk-service">
              <select id="bk-service" value={form.service} onChange={set("service")} className={`${inputCls} appearance-none`}>
                {booking.services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>

            <Field label="Preferred date" htmlFor="bk-date">
              <input id="bk-date" type="date" value={form.date} onChange={set("date")} className={inputCls} />
            </Field>

            <Field label="Preferred time" htmlFor="bk-time">
              <input id="bk-time" type="time" value={form.time} onChange={set("time")} className={inputCls} />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Notes (optional)" htmlFor="bk-notes">
                <textarea id="bk-notes" rows={3} value={form.notes} onChange={set("notes")} placeholder="Anything we should know?" className={`${inputCls} resize-none`} />
              </Field>
            </div>

            <div className="sm:col-span-2 mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="submit" className="btn btn-primary w-full sm:w-auto">
                <span>Request on WhatsApp</span>
              </button>
              {contact.email && (
                <button type="button" onClick={submitEmail} className="btn btn-ghost w-full sm:w-auto">
                  <span>Send by email</span>
                </button>
              )}
            </div>

            <p className="sm:col-span-2 font-sans text-[0.72rem] text-muted">{booking.note}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
