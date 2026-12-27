"use client";
import { useState, type FormEvent } from "react";
import { Loader2, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import Socials from "./Socials";

const fields = [["name", "Full Name", "text", 100], ["email", "Email Address", "email", 200], ["subject", "Subject", "text", 150]] as const;

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data: { error?: string } = await res.json();
      if (!res.ok) throw new Error(data.error);
      form.reset();
      setStatus({ ok: true, text: "Message sent. Thank you!" });
    } catch (err) {
      setStatus({ ok: false, text: (err instanceof Error && err.message) || "Message not sent. Please try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contacts" className="wrap grid gap-10 md:grid-cols-2">
      <div className="space-y-5">
        <h2>Let’s Build Something Together.</h2>
        <p className="text-slate-400">I’m open to collaboration, internship opportunities, and development projects. Send me a message.</p>
        {site.email && <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all hover:text-caramel"><Mail size={18} />{site.email}</a>}
        {site.phone && <a href={`tel:${site.phone}`} className="flex items-center gap-2 hover:text-caramel"><Phone size={18} />{site.phone}</a>}
        <Socials />
      </div>
      <form onSubmit={submit} className="neu space-y-4 rounded-2xl p-6">
        {fields.map(([name, label, type, max]) => (
          <label key={name} className="block">{label}<input name={name} type={type} required maxLength={max} className="field" /></label>
        ))}
        <label className="block">Message<textarea name="message" required minLength={10} maxLength={5000} rows={5} className="field" /></label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button disabled={sending} className="btn btn-main disabled:opacity-60">
          {sending && <Loader2 size={18} className="animate-spin" />}{sending ? "Sending" : "Send message"}
        </button>
        <p role="status" className={status?.ok ? "text-emerald-300" : "text-rose-300"}>{status?.text}</p>
      </form>
    </section>
  );
}
