"use client";

import { useState } from "react";

const FORMSPREE_NEWSLETTER_ID = process.env.NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID;

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    if (!FORMSPREE_NEWSLETTER_ID) {
      setStatus("error");
      return;
    }
    try {
      const body = new FormData();
      body.append("email", email.trim());
      body.append("_subject", "Newsletter signup — irinapapuc.com");
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_NEWSLETTER_ID}`, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="h-screen overflow-y-auto gallery-scroll">
      <div className="max-w-md mx-auto px-8 py-16 md:py-24">
        <h1 className="text-2xl font-light tracking-wide mb-2">Newsletter</h1>
        <p className="text-sm text-foreground/80 font-light mb-10">
          Get updates on new work, exhibitions, and occasional thoughts on art and making.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              disabled={status === "loading"}
              className="w-full px-4 py-3 text-sm bg-background border border-border rounded-md placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-foreground/20 focus:border-foreground/30 transition-colors disabled:opacity-60"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 text-sm font-medium border border-border bg-background hover:bg-foreground/5 focus:outline-none focus:ring-1 focus:ring-foreground/20 rounded-md transition-colors disabled:opacity-60"
          >
            {status === "loading" ? "Subscribing…" : "Subscribe"}
          </button>
        </form>

        {status === "success" && (
          <p className="mt-6 text-sm text-foreground/80 font-light">
            Thanks — you&rsquo;re on the list.
          </p>
        )}
        {status === "error" && (
          <p className="mt-6 text-sm text-red-600/90 font-light">
            Something went wrong. Please try again later.
          </p>
        )}
        {!FORMSPREE_NEWSLETTER_ID && (
          <p className="mt-8 text-xs text-muted font-light border-t border-border pt-6">
            Newsletter signup not configured yet. Add <code className="bg-muted/50 px-1 rounded">NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID</code> to <code className="bg-muted/50 px-1 rounded">.env.local</code> — see .env.example.
          </p>
        )}
      </div>
    </div>
  );
}
