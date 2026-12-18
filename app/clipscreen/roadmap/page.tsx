import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ClipScreen Roadmap",
  description: "See what’s available in ClipScreen and what’s coming next.",
};

const roadmap = [
  { title: "Quick capture", status: "done" },
  { title: "Stacked previews", status: "done" },
  { title: "Quick markup", status: "coming soon" },
  { title: "Cloud save and sharing", status: "coming soon" },
] as const;

export default function ClipScreenRoadmapPage() {
  return (
    <article className="mx-auto max-w-[640px] px-4 [text-shadow:none]">
      <Link href="/clipscreen" className="mb-4 inline-block font-sans text-sm">
        ← ClipScreen
      </Link>
      <h1 className="font-[var(--font-playfair)] text-3xl tracking-tight sm:text-4xl">
        Roadmap
      </h1>
      <div className="mt-4 max-w-[58ch] space-y-3 text-[0.95em] text-[#514942]">
        <p>
          I’m building ClipScreen because I love design. I want tools that are simple,
          precise, and delightful to use.
        </p>
        <p>
          We’re a small but mighty team and we ship nearly every day. We’re building in the open,
          taking inspiration from how you work, and genuinely excited to hear what you think.
        </p>
      </div>
      <ul className="mt-6 list-none divide-y divide-black/10 border-y border-black/10 p-0">
        {roadmap.map(({ title, status }) => (
          <li key={title} className="flex items-center justify-between gap-3 py-3">
            <h2 className="font-sans text-sm font-semibold">{title}</h2>
            <span className="rounded-full border border-black/15 px-2.5 py-0.5 font-sans text-xs text-[#514942]">
              {status}
            </span>
          </li>
        ))}
      </ul>
      <a className="mt-5 inline-block font-sans text-sm" href="https://x.com/perbhatk">
        Share feedback on X
      </a>
    </article>
  );
}
