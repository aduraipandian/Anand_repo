"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setStatus(data.error ?? "Could not save that email. Try again.");
        return;
      }
      setEmail("");
      setStatus("You are on the list. This example can be sent by email.");
    } catch {
      setStatus("Could not save that email. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="newsletter card" id="newsletter">
      <p className="eyebrow">Newsletter</p>
      <h2>Keep this example</h2>
      <p className="note">Leave an email if you want this one example sent to you.</p>
      <form onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="email" style={{ position: "absolute", left: "-9999px" }}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Saving..." : "Keep me posted"}
        </button>
      </form>
      <p className="form-status" role="status">
        {status}
      </p>
    </section>
  );
}
