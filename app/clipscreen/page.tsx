import type { Metadata } from "next";
import Image from "next/image";
import { getDownloadConfig } from "./download-config";
import { DownloadForm } from "./download-form";
import { UpdatesSignup } from "./updates-signup";

// Read the release token from the deployment environment on each request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ClipScreen for Mac",
  description: "Capture an area or your whole screen, then copy or save it from a preview in the corner.",
};

const roadmap = [
  {
    title: "Quick capture",
    description: "Capture an area or the whole screen with a keyboard shortcut.",
    status: "Shipped",
  },
  {
    title: "Stacked previews",
    description: "Copy or save from the preview, or drag the stack to the other corner.",
    status: "Shipped",
  },
  {
    title: "Quick markup",
    description: "Simple annotations for the moments a screenshot needs a little context.",
    status: "Exploring",
  },
] as const;

export default function ClipScreenPage() {
  return (
    <article className="mx-auto max-w-[640px] px-4 [text-shadow:none]">
      <div className="grid items-center gap-8 sm:grid-cols-[1fr_190px]">
        <div>
          <h1 className="font-[var(--font-playfair)] text-5xl leading-tight tracking-tight">ClipScreen</h1>
          <p className="mt-4 max-w-[34ch] text-lg leading-relaxed">
            Screenshot. Copy. Save. Fast. Free.
          </p>
          {getDownloadConfig() ? (
            <DownloadForm />
          ) : (
            <p className="mt-6 text-sm font-medium text-[#654c3d]">Download coming soon</p>
          )}
          <p className="mt-2 text-sm text-[#655d56]">macOS 14 or later · Apple silicon and Intel</p>
          <UpdatesSignup />
        </div>
        <figure className="m-0 grid place-items-center rounded-2xl border border-black/10 bg-[#dfd7ce] px-5 py-6 sm:justify-self-end">
          <Image
            src="/clipscreen/macos-preview-stack.png"
            alt="Three ClipScreen previews of abstract macOS wallpapers, with Copy and Save on the middle preview"
            width={368}
            height={716}
            sizes="150px"
            className="h-auto w-[142px] drop-shadow-md"
            priority
          />
        </figure>
      </div>
      <section aria-labelledby="roadmap-title" className="mt-12 border-t border-black/15 pt-8 sm:mt-16">
        <h2 id="roadmap-title" className="font-[var(--font-playfair)] text-3xl tracking-tight sm:text-4xl">
          Roadmap
        </h2>
        <div className="mt-4 max-w-[58ch] space-y-3 text-[0.95em] text-[#514942]">
          <p>
            I’m building ClipScreen because I love a good utility. I want tools that are simple,
            precise, and delightful to use.
          </p>
          <p>
            We’re a small but mighty team and we ship nearly every day. We’re building in the open,
            taking inspiration from how you work, and genuinely excited to hear what you think.
          </p>
        </div>
        <ul className="mt-6 list-none divide-y divide-black/10 border-y border-black/10 p-0">
          {roadmap.map(({ title, description, status }) => (
            <li key={title} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-4">
              <div>
                <h3 className="font-sans text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#655d56]">{description}</p>
              </div>
              <span className="self-start rounded-full border border-black/15 px-2.5 py-0.5 font-sans text-xs text-[#514942]">
                {status}
              </span>
            </li>
          ))}
        </ul>
        <a className="mt-5 inline-block font-sans text-sm" href="https://x.com/perbhatk">
          Share feedback on X
        </a>
      </section>
    </article>
  );
}
