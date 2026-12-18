import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDownloadConfig } from "./download-config";
import { DownloadForm } from "./download-form";
import { UpdatesSignup } from "./updates-signup";

// Read the release token from the deployment environment on each request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ClipScreen for Mac",
  description: "Capture an area or your whole screen, then copy or save it from a preview in the corner.",
};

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
            src="/clipscreen/macos-preview-stack-controls-last.png"
            alt="Three ClipScreen previews of abstract macOS wallpapers, with Copy and Save on the bottom preview"
            width={368}
            height={716}
            sizes="150px"
            className="h-auto w-[142px] drop-shadow-md"
            priority
          />
        </figure>
      </div>
      <footer className="mt-8">
        <Link href="/clipscreen/roadmap">Roadmap</Link>
      </footer>
    </article>
  );
}
