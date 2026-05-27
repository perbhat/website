"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SUPABASE_URL = "https://tnimngitavxsxjfmwqhy.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRuaW1uZ2l0YXZ4c3hqZm13cWh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMTAwODEsImV4cCI6MjA5MTY4NjA4MX0.WT4BvZUBnKq6yHkWQK-lVX15ABDnXNAdMQDB_fO_nng";

export default function CactusPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function handleSubmit() {
    if (!isValid || submitting) return;
    setSubmitting(true);
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/cactus_signups`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ email }),
      });
    } catch {
      // still confirm submission to user
    }
    setSubmitted(true);
    setSubmitting(false);
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== "j" && e.key !== "J") return;

      if (isTyping) return;
      if (submitted) return;
      e.preventDefault();
      if (isValid) {
        void handleSubmit();
      } else {
        emailInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, isValid]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white [text-shadow:none]">
      <nav className="mx-auto flex w-full max-w-[1080px] items-center justify-between px-8 pt-7 max-[700px]:px-5 max-[700px]:pt-5">
        <Link href="/" className="flex items-center gap-2.5 !no-underline">
          <Image
            src="/cactus/cactus-logo.png"
            alt="Cactus"
            width={28}
            height={28}
            priority
            className="rounded-[7px]"
          />
          <span className="text-[0.95rem] font-semibold tracking-tight !text-[#111]">
            cactus
          </span>
        </Link>
        <div className="flex items-center gap-6 text-[0.92rem]">
          <button
            type="button"
            onClick={() => {
              if (submitted) return;
              emailInputRef.current?.focus();
              emailInputRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
            disabled={submitted}
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#111] px-3 py-1.5 text-white transition-colors hover:bg-black disabled:cursor-default disabled:opacity-60"
          >
            <span>{submitted ? "On the list" : "Join waitlist"}</span>
            {!submitted && (
              <kbd className="grid h-5 min-w-[20px] place-items-center rounded-[4px] bg-white/15 px-1 font-mono text-[0.72rem] font-medium leading-none text-white/90">
                J
              </kbd>
            )}
          </button>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-[1080px] px-8 max-[700px]:px-5">
        <section className="pt-20 pb-10 text-center max-[700px]:pt-14 max-[700px]:pb-8">
          <h1 className="mx-auto max-w-[640px] text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#111]">
            Markdown Notes
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-[clamp(1rem,1.4vw,1.12rem)] leading-[1.55] text-[#666]">
            cactus is a simple mac app for writing markdown. your notes are
            automatically saved in a directory structure that is easily
            accessible by you or your agents.
          </p>

          {!submitted ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSubmit();
              }}
              className="mx-auto mt-8 flex w-full max-w-[440px] flex-col items-stretch gap-2"
            >
              <div className="flex items-stretch gap-2 max-[480px]:flex-col">
                <input
                  ref={emailInputRef}
                  type="email"
                  required
                  placeholder="your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-[10px] border border-[#e5e5e5] bg-white px-4 py-2.5 text-[0.98rem] text-[#111] outline-none transition-colors placeholder:text-[#aaa] focus:border-[#111]"
                />
                <button
                  type="submit"
                  disabled={!isValid || submitting}
                  className={`inline-flex items-center justify-center gap-2.5 rounded-[10px] px-5 py-2.5 text-[0.98rem] transition-colors ${
                    isValid && !submitting
                      ? "bg-[#111] text-white hover:bg-black"
                      : "cursor-not-allowed bg-[#ddd] text-white"
                  }`}
                >
                  <span>{submitting ? "..." : "Join waitlist"}</span>
                  <kbd
                    className={`grid h-5 min-w-[20px] place-items-center rounded-[4px] px-1 font-mono text-[0.72rem] font-medium leading-none ${
                      isValid && !submitting
                        ? "bg-white/15 text-white/90"
                        : "bg-white/30 text-white"
                    }`}
                  >
                    J
                  </kbd>
                </button>
              </div>
            </form>
          ) : (
            <div className="mx-auto mt-8 flex w-full max-w-[440px] flex-col items-center gap-2">
              <p className="text-[1rem] font-semibold text-[#111]">
                You&apos;re on the list.
              </p>
              <p className="text-[0.9rem] text-[#666]">
                We&apos;ll be in touch when cactus is ready.
              </p>
            </div>
          )}

          <p className="mt-6 text-[0.78rem] text-[#bbb]">
            macOS · Apple Silicon · coming soon
          </p>
        </section>

        <section className="mx-auto w-full max-w-[1040px]">
          <Image
            src="/cactus/cactus-screenshot.png"
            alt="Cactus app screenshot"
            width={2808}
            height={2088}
            priority
            className="h-auto w-full rounded-t-[20px] shadow-[0_22px_60px_rgba(0,0,0,0.10)]"
          />
        </section>
      </main>
    </div>
  );
}
