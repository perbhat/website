"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SUPABASE_URL = "https://tnimngitavxsxjfmwqhy.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRuaW1uZ2l0YXZ4c3hqZm13cWh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMTAwODEsImV4cCI6MjA5MTY4NjA4MX0.WT4BvZUBnKq6yHkWQK-lVX15ABDnXNAdMQDB_fO_nng";

export default function CactusPage() {
  const [email, setEmail] = useState("");
  const [useCase, setUseCase] = useState("");
  const [signupId, setSignupId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showUseCaseModal, setShowUseCaseModal] = useState(false);
  const [savingUseCase, setSavingUseCase] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const useCaseInputRef = useRef<HTMLTextAreaElement>(null);

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function handleSubmit() {
    if (!isValid || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/cactus_signups`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const body = await res.text();
        setSubmitError(
          `Couldn't save your signup (${res.status}). ${
            body ? body.slice(0, 200) : "Please try again in a moment."
          }`
        );
        setSubmitting(false);
        return;
      }
      const rows = (await res.json()) as Array<{ id?: string }>;
      if (rows[0]?.id) setSignupId(rows[0].id);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Couldn't reach the server: ${err.message}`
          : "Couldn't reach the server. Please try again."
      );
      setSubmitting(false);
      return;
    }
    setSubmitted(true);
    setSubmitting(false);
    setShowUseCaseModal(true);
  }

  async function handleUseCaseSubmit() {
    if (savingUseCase) return;
    const trimmed = useCase.trim();
    if (!trimmed) {
      setShowUseCaseModal(false);
      return;
    }
    setSavingUseCase(true);
    if (signupId) {
      try {
        await fetch(
          `${SUPABASE_URL}/rest/v1/cactus_signups?id=eq.${signupId}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify({ use_case: trimmed }),
          }
        );
      } catch {
        // ignore
      }
    }
    setSavingUseCase(false);
    setShowUseCaseModal(false);
  }

  useEffect(() => {
    if (!showUseCaseModal) return;
    useCaseInputRef.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowUseCaseModal(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showUseCaseModal]);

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
          </button>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-[1080px] px-8 max-[700px]:px-5">
        <section className="pt-20 pb-10 text-center max-[700px]:pt-14 max-[700px]:pb-8">
          <h1 className="mx-auto max-w-[640px] text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#111]">
            Markdown Notes
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-[clamp(1rem,1.4vw,1.12rem)] leading-[1.55] text-[#666]">
            cactus is a native mac app for writing markdown. your notes are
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
                  className={`inline-flex items-center justify-center rounded-[10px] px-5 py-2.5 text-[0.98rem] transition-colors ${
                    isValid && !submitting
                      ? "bg-[#111] text-white hover:bg-black"
                      : "cursor-not-allowed bg-[#ddd] text-white"
                  }`}
                >
                  {submitting ? "..." : "Join waitlist"}
                </button>
              </div>
              {submitError && (
                <p className="mt-1 text-left text-[0.85rem] text-[#c0392b]">
                  {submitError}
                </p>
              )}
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

      {showUseCaseModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4"
          onClick={() => setShowUseCaseModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-[16px] bg-white p-7 shadow-[0_22px_60px_rgba(0,0,0,0.18)]"
          >
            <h2 className="text-[1.15rem] font-semibold text-[#111]">
              What will you use cactus for?
            </h2>
            <p className="mt-1 text-[0.9rem] text-[#666]">
              Helps us build the right thing for you.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleUseCaseSubmit();
              }}
              className="mt-5 flex flex-col gap-3"
            >
              <textarea
                ref={useCaseInputRef}
                value={useCase}
                onChange={(e) => setUseCase(e.target.value)}
                placeholder="journaling, code notes, second brain, ..."
                rows={3}
                className="w-full resize-none rounded-[10px] border border-[#e5e5e5] bg-white px-4 py-2.5 text-[0.95rem] text-[#111] outline-none transition-colors placeholder:text-[#aaa] focus:border-[#111]"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUseCaseModal(false)}
                  className="rounded-[10px] px-4 py-2 text-[0.9rem] text-[#666] hover:text-[#111]"
                >
                  Skip
                </button>
                <button
                  type="submit"
                  disabled={savingUseCase || !useCase.trim()}
                  className={`rounded-[10px] px-4 py-2 text-[0.9rem] transition-colors ${
                    !savingUseCase && useCase.trim()
                      ? "bg-[#111] text-white hover:bg-black"
                      : "cursor-not-allowed bg-[#ddd] text-white"
                  }`}
                >
                  {savingUseCase ? "Saving..." : "Send"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
