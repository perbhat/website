"use client";

import { type FormEvent, useState } from "react";
import { normalizeEmail } from "./email-address";

export function DownloadForm() {
  const [address, setAddress] = useState("");
  const canDownload = normalizeEmail(address) !== null;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);

  async function download(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = normalizeEmail(address);
    if (busy || !email) return;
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
    <form className="relative mt-8 text-base" onSubmit={download} aria-busy={busy}>
      <div className="flex gap-1 rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 focus-within:border-white/50">
        <label className="sr-only" htmlFor="clipscreen-email">Email address to download</label>
        <input
          id="clipscreen-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="Email address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          required
          className="min-w-0 flex-1 px-2 text-white outline-none placeholder:text-[#99999f]"
        />
        <button
          type="submit"
          disabled={busy || !canDownload}
          className="shrink-0 cursor-pointer rounded-[10px] bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 disabled:cursor-default disabled:bg-white/10 disabled:text-[#aaaab0]"
        >
          {busy ? "Preparing…" : "Download"}
        </button>
      </div>
      {message && <p className="mt-3 text-sm text-zinc-300" role={failed ? "alert" : "status"}>{message}</p>}
    </form>
  );
}
