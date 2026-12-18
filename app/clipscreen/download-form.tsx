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
    const subscribeToUpdates = !new FormData(event.currentTarget).has("optOutOfUpdates");
    setBusy(true);
    setMessage("");
    setFailed(false);

    try {
      const response = await fetch("/api/clipscreen/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, subscribeToUpdates }),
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
    <form className="mt-8 max-w-[22rem] text-base" onSubmit={download} aria-busy={busy}>
      <div className="flex gap-2">
        <label className="sr-only" htmlFor="clipscreen-email">Email address to download</label>
        <input
          id="clipscreen-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="you@example.com"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          required
          className="min-w-0 flex-1 rounded-lg border border-[#dedede] bg-white px-3 py-2.5 text-[#171717] placeholder:text-[#929298]"
        />
        <button
          type="submit"
          disabled={busy || !canDownload}
          className="shrink-0 rounded-lg bg-[#171717] px-4 py-2.5 font-medium text-white hover:bg-[#353535] disabled:cursor-default disabled:bg-[#f4f4f4] disabled:text-[#88888e]"
        >
          {busy ? "Preparing…" : "Download"}
        </button>
      </div>
      <label className="mt-3 flex w-fit items-center gap-2 text-sm text-[#707074] cursor-pointer">
        <input name="optOutOfUpdates" type="checkbox" className="size-4 accent-[#0667ce]" />
        Opt out of future updates
      </label>
      {message && <p className="mt-2" role={failed ? "alert" : "status"}>{message}</p>}
    </form>
  );
}
