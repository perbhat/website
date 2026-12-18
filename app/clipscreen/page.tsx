import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "ClipScreen for Mac",
  description: "Capture an area or your whole screen, then copy or save it from a preview in the corner.",
};

const release: { version: string; available: boolean } = {
  version: "1.4",
  available: false,
};

export default function ClipScreenPage() {
  const download = `https://github.com/perbhat/website/releases/download/clipscreen-v${release.version}/ClipScreen-${release.version}-universal.zip`;

  return (
    <article className="mx-auto max-w-[640px] px-4 [text-shadow:none]">
      <div className="grid items-center gap-8 sm:grid-cols-[1fr_190px]">
        <div>
          <Image src="/clipscreen/icon.png" alt="" width={72} height={72} priority className="-ml-2 mb-2" />
          <h1 className="font-[var(--font-playfair)] text-5xl leading-tight tracking-tight">ClipScreen</h1>
          <p className="mt-4 max-w-[34ch] text-lg leading-relaxed">
            Take a screenshot. Copy or save it right from the corner of your screen.
          </p>
          {release.available ? (
            <a
              href={download}
              className="mt-6 inline-flex rounded-lg bg-[#312923] px-5 py-2.5 font-sans text-sm font-semibold !text-white !no-underline hover:bg-[#4a3b30]"
            >
              Download for Mac
            </a>
          ) : (
            <p className="mt-6 text-sm font-medium text-[#654c3d]">Download coming soon</p>
          )}
          <p className="mt-2 text-sm text-[#655d56]">macOS 14 or later · Apple silicon and Intel</p>
        </div>
        <figure className="m-0 grid place-items-center rounded-2xl border border-black/10 bg-[#dfd7ce] px-5 py-6 sm:justify-self-end">
          <Image
            src="/clipscreen/preview-stack.png"
            alt="Three stacked screenshot previews with Copy and Save controls on the middle one"
            width={368}
            height={716}
            sizes="150px"
            className="h-auto w-[142px] drop-shadow-md"
            priority
          />
        </figure>
      </div>
      <div className="mt-9 border-t border-black/15 pt-5 text-[0.95em] text-[#514942]">
        Previews stay until you act on them. Drag the stack to either corner, or hide the menu bar icon.
      </div>
    </article>
  );
}
