"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

const DOWNLOAD_URL =
  "https://github.com/perbhat/website/releases/download/cactus-v0.1.0/Cactus-0.1.0-arm64.dmg";

export default function CactusPage() {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "d" || e.key === "D") {
        e.preventDefault();
        window.location.href = DOWNLOAD_URL;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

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
          <Link
            href="/"
            className="!text-[#666] !no-underline hover:!text-[#111]"
          >
            home
          </Link>
          <a
            href={DOWNLOAD_URL}
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#111] px-3 py-1.5 !text-white !no-underline transition-colors hover:bg-black"
          >
            <span>Download</span>
            <kbd className="grid h-5 min-w-[20px] place-items-center rounded-[4px] bg-white/15 px-1 font-mono text-[0.72rem] font-medium leading-none text-white/90">
              D
            </kbd>
          </a>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-[1080px] px-8 max-[700px]:px-5">
        <section className="pt-20 pb-10 text-center max-[700px]:pt-14 max-[700px]:pb-8">
          <h1 className="mx-auto max-w-[640px] text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-[#111]">
            The cleanest markdown notes app.
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-[clamp(1rem,1.4vw,1.12rem)] leading-[1.55] text-[#666]">
            cactus is a simple mac app for writing markdown. your notes are
            automatically saved in a directory structure that is easily
            accessible by you or your agents.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 max-[480px]:flex-col">
            <a
              href={DOWNLOAD_URL}
              className="inline-flex items-center gap-2.5 rounded-[10px] bg-[#111] px-5 py-2.5 text-[0.98rem] !text-white !no-underline transition-colors hover:bg-black"
            >
              <span>Download Cactus</span>
              <kbd className="grid h-5 min-w-[20px] place-items-center rounded-[4px] bg-white/15 px-1 font-mono text-[0.72rem] font-medium leading-none text-white/90">
                D
              </kbd>
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#e5e5e5] px-5 py-2.5 text-[0.98rem] !text-[#333] !no-underline transition-colors hover:bg-[#fafafa]"
            >
              <span>About the maker</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
          <p className="mt-4 text-[0.82rem] text-[#999]">
            macOS · Apple Silicon · v0.1.0
          </p>
        </section>

        <section className="mx-auto h-[640px] w-full max-w-[960px] overflow-hidden rounded-t-[20px] border border-b-0 border-[#e5e5e5] bg-[#191a18] shadow-[0_22px_60px_rgba(0,0,0,0.10)]">
          <div className="relative h-full overflow-hidden bg-[#1b1e1a] text-[#e7e4dc]">
            <div className="flex items-center gap-1.5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <aside className="absolute bottom-3 left-3 top-12 w-[210px] rounded-[16px] bg-[#20241f] px-5 py-7 max-[620px]:hidden">
              <div className="mb-6 flex items-center justify-between">
                <p className="m-0 [font-family:var(--font-lora)] text-[1rem] font-bold text-[#f3f1ea]">
                  All Notes
                </p>
                <span className="relative h-5 w-5 text-[#a5aaa2]">
                  <span className="absolute left-[2px] top-[1px] h-[11px] w-[11px] rounded-full border-2 border-current" />
                  <span className="absolute left-[13px] top-[13px] h-[2px] w-[8px] rotate-45 rounded-full bg-current" />
                </span>
              </div>
              {[
                ["For Faisal had a fire within him", "5/22"],
                ["I think you're right. Currently", "5/21"],
                ["How to make toy-like products", "5/21"],
              ].map(([title, date], index) => (
                <article
                  key={title}
                  className={`mb-3 rounded-[12px] px-4 py-3 [font-family:var(--font-lora)] ${
                    index === 0 ? "bg-[#303630]" : ""
                  }`}
                >
                  <h2 className="mb-1 truncate text-[0.85rem] font-bold leading-tight text-[#f2f0e9]">
                    {title}
                  </h2>
                  <p className="m-0 truncate text-[0.76rem] font-semibold leading-5 text-[#a5aca0]">
                    <span className="text-[#f0eee2]">{date}</span> No additional
                    text
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-[0.76rem] font-semibold text-[#9da598]">
                    <span className="inline-block h-2.5 w-3 rounded-[2px] border-2 border-current" />
                    Notes
                  </p>
                </article>
              ))}
            </aside>
            <section className="relative h-full pl-[240px] pr-10 pt-16 max-[620px]:pl-8 max-[620px]:pr-8">
              <div className="absolute right-4 top-4 flex items-center gap-2 text-[0.9rem] text-[#c5c8bf]">
                <span className="rounded-full border border-[#3d423b] px-2.5 py-1.5">
                  Aa
                </span>
                <span className="rounded-full border border-[#3d423b] px-2.5 py-1.5 font-semibold">
                  B<span className="italic">I</span>
                  <span className="underline">U</span>
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-[#3d423b]">
                  <span className="flex flex-col gap-[3px]">
                    <span className="h-1 w-1 rounded-full bg-current" />
                    <span className="h-1 w-1 rounded-full bg-current" />
                    <span className="h-1 w-1 rounded-full bg-current" />
                  </span>
                </span>
              </div>
              <div className="max-w-[620px]">
                <h2 className="[font-family:var(--font-lora)] text-[clamp(2rem,3.5vw,3.25rem)] font-bold leading-[1.12] text-[#f2f0e9]">
                  For Faisal had a fire within him
                </h2>
                <p className="mt-6 max-w-[520px] [font-family:var(--font-lora)] text-[1.15rem] leading-[1.8] text-[#c7c3ba]">
                  and for the first time he was ready to hear its wisdom.
                </p>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}
