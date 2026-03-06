"use client";

import { useState } from "react";

const FORMSPREE_CONTACT_ID = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID;

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus("loading");
    if (!FORMSPREE_CONTACT_ID) {
      setStatus("error");
      return;
    }
    try {
      const formData = new FormData(e.target as HTMLFormElement);
      formData.append("_subject", "Contact from website — irinapapuc.com");
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_CONTACT_ID}`, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="h-screen overflow-y-auto gallery-scroll">
      <div className="max-w-md mx-auto px-8 py-16 md:py-24">
        <h1 className="text-2xl font-light tracking-wide mb-2">Contact</h1>
        <p className="text-sm text-foreground/80 font-light mb-10">
          For enquiries about my work, commissions, or collaborations, send a message below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-medium text-muted mb-1.5">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
              disabled={status === "loading"}
              className="w-full px-4 py-3 text-sm bg-background border border-border rounded-md placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-foreground/20 focus:border-foreground/30 transition-colors disabled:opacity-60"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-medium text-muted mb-1.5">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              disabled={status === "loading"}
              className="w-full px-4 py-3 text-sm bg-background border border-border rounded-md placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-foreground/20 focus:border-foreground/30 transition-colors disabled:opacity-60"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-muted mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              disabled={status === "loading"}
              rows={5}
              className="w-full px-4 py-3 text-sm bg-background border border-border rounded-md placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-foreground/20 focus:border-foreground/30 transition-colors resize-y min-h-[120px] disabled:opacity-60"
              placeholder="Your message…"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 text-sm font-medium border border-border bg-background hover:bg-foreground/5 focus:outline-none focus:ring-1 focus:ring-foreground/20 rounded-md transition-colors disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : "Send"}
          </button>
        </form>

        {status === "success" && (
          <p className="mt-6 text-sm text-foreground/80 font-light">
            Thank you. I&rsquo;ll get back to you as soon as I can.
          </p>
        )}
        {status === "error" && (
          <p className="mt-6 text-sm text-red-600/90 font-light">
            Something went wrong. You can email directly at{" "}
            <a href="mailto:irina.m.papuc@gmail.com" className="underline underline-offset-2">
              irina.m.papuc@gmail.com
            </a>
            .
          </p>
        )}
        {!FORMSPREE_CONTACT_ID && (
          <p className="mt-8 text-xs text-muted font-light border-t border-border pt-6">
            Form delivery not configured yet. Add <code className="bg-muted/50 px-1 rounded">NEXT_PUBLIC_FORMSPREE_CONTACT_ID</code> to <code className="bg-muted/50 px-1 rounded">.env.local</code> — see README or .env.example.
          </p>
        )}
      </div>
    </div>
  );
}
