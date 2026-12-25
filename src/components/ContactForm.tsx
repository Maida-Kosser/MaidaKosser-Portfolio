"use client";
import { useRef, useState } from "react";
import { site } from "@/content/portfolio";

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");

  const values = () => Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
  const mailto = () => {
    const v = values();
    return `mailto:${site.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}\n${v.email}`)}`;
  };
  const fallback = (message: string) => {
    setStatus(message);
    setDraft(mailto());
  };

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setDraft("");
    setStatus("Sending…");
    const slow = setTimeout(() => setStatus("Still sending. Please keep this tab open."), 8000);
    const signal = AbortSignal.timeout(115000);
    let submitted = false;
    try {
      const check = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values()),
        signal,
      });
      const result = await check.json();
      if (!check.ok || !result.validated || !result.fields) {
        if ([400, 429].includes(check.status)) setStatus(result.error);
        else fallback("The message could not be checked. Use your email app instead.");
        return;
      }
      // Submitted once from the visitor's browser. Never retried after a timeout, which could send it twice.
      submitted = true;
      const receipt = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: new URLSearchParams(result.fields),
        credentials: "omit",
        signal,
      });
      const confirmation = await receipt.json();
      if (!receipt.ok || ![true, "true"].includes(confirmation.success)) {
        fallback("The mail service did not accept this message. Use your email app instead.");
        return;
      }
      form.current?.reset();
      setStatus("Thank you. Your message was accepted for delivery.");
    } catch {
      fallback(submitted ? "We could not confirm delivery. Your message may still arrive; please wait before trying again." : "We could not connect to the contact form. You can send your message using your email app.");
    } finally {
      clearTimeout(slow);
      setBusy(false);
    }
  }

  return (
    <form ref={form} onSubmit={send} onInput={() => draft && setDraft(mailto())} aria-busy={busy} method="post" action="/api/contact">
      <div className="form-heading"><span>YOUR NOTE TO ME</span><span>✳</span></div>
      <div className="contact-row"><label>
        Your name *
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" readOnly={busy} />
      </label>
      <label>
        Your email *
        <input name="email" type="email" required maxLength={254} autoComplete="email" readOnly={busy} />
      </label></div>
      <label>
        What’s this about? *
        <input name="subject" required maxLength={120} readOnly={busy} />
      </label>
      <label>
        Your question, or the role you’re hiring for
        <textarea name="message" required minLength={10} maxLength={3000} rows={6} readOnly={busy} />
      </label>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" hidden />
      <button disabled={busy}>{busy ? "Sending…" : "Send your note ↗"}</button>
      <p role="status">{status}</p>
      {draft && <a href={draft}>Open the message in your email app</a>}
      <noscript><p>JavaScript is required for this form. <a href={`mailto:${site.email}`}>Send an email directly instead.</a></p></noscript><p className="contact-privacy">Messages are processed by <a href="https://formsubmit.co/">FormSubmit</a>. Please leave out sensitive information.</p>
    </form>
  );
}
