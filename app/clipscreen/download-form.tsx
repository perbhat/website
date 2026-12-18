"use client";

import { type FormEvent, useState } from "react";

export function DownloadForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);

  async function download(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const email = new FormData(event.currentTarget).get("email");
    setBusy(true);
    setMessage("");
    setFailed(false);

    try {
      const response = await fetch("/api/clipscreen/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "The download failed. Please try again.");
      }

      const archive = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = archive;
      link.download = "ClipScreen.zip";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(archive), 1000);
      setMessage("Your download has started.");
    } catch (error) {
      setFailed(true);
      setMessage(error instanceof Error ? error.message : "The download failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="mt-6 max-w-xs font-sans text-sm" onSubmit={download} aria-busy={busy}>
      <label className="block font-medium" htmlFor="clipscreen-email">Email address</label>
      <input
        id="clipscreen-email"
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
        disabled={busy}
        className="mt-2 w-full rounded-lg bg-[#312923] px-4 py-2.5 font-semibold text-white hover:bg-[#4a3b30] disabled:opacity-60"
      >
        {busy ? "Preparing download…" : "Download for Mac"}
      </button>
      <p className="mt-2 text-xs text-[#655d56]">ClipScreen records your email with your download.</p>
      {message && <p className="mt-2" role={failed ? "alert" : "status"}>{message}</p>}
    </form>
  );
}
