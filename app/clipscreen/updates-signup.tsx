"use client";

import { type FormEvent, useState } from "react";

export function UpdatesSignup() {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "saving") return;
    const email = new FormData(event.currentTarget).get("email");
    setStatus("saving");

    try {
      const response = await fetch("/api/clipscreen/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(response.ok ? "saved" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <details className="mt-4 max-w-xs font-sans text-sm">
      <summary className="w-fit cursor-pointer text-[#51453c] hover:underline">
        Just want feature updates?
      </summary>
      {status === "saved" ? (
        <p className="mt-2" role="status">You’re signed up for ClipScreen feature updates.</p>
      ) : (
        <form className="mt-2" onSubmit={subscribe} aria-busy={status === "saving"}>
          <label className="block font-medium" htmlFor="clipscreen-updates-email">Email address for updates</label>
          <input
            id="clipscreen-updates-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
            required
            className="mt-1 w-full rounded-lg border border-black/20 bg-white/70 px-3 py-2"
          />
          <button
            type="submit"
            disabled={status === "saving"}
            className="mt-2 rounded-lg border border-black/20 px-4 py-2 font-semibold hover:bg-black/5 disabled:opacity-60"
          >
            {status === "saving" ? "Signing up…" : "Subscribe"}
          </button>
          {status === "error" && <p className="mt-2" role="alert">Signup failed. Check your email address and try again.</p>}
        </form>
      )}
    </details>
  );
}
