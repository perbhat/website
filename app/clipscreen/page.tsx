import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDownloadConfig } from "./download-config";
import { DownloadForm } from "./download-form";
import { UpdatesSignup } from "./updates-signup";

// Read the release token from the deployment environment on each request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ClipScreen",
  description: "Capture an area or your whole screen, then copy or save it from a preview in the corner.",
};

export default function ClipScreenPage() {
  return (
    <article className="clipscreen-landing font-sans [text-shadow:none]">
      <header>
        <h1 className="text-[clamp(2.65rem,8vw,5.25rem)] font-bold leading-[0.99] tracking-[-0.075em] text-[#151515]">
          Hi this is ClipScreen.
        </h1>
        <div className="mt-8 space-y-5 text-[clamp(1.125rem,2.8vw,1.5rem)] leading-snug tracking-[-0.025em] text-[#626262]">
          <p>it&apos;s a mac app i made for myself.</p>
          <p>a dead simple tool to clip your screen.</p>
          <p>clip, copy, save</p>
          <p>native swift. local. free.</p>
          <p>enjoy</p>
        </div>
      </header>

      <div className="mt-8 grid items-start gap-8 border-t border-[#e5e5e5] pt-2 sm:grid-cols-[1fr_190px]">
        <div>
          {getDownloadConfig() ? (
            <DownloadForm />
          ) : (
            <p className="mt-6 text-sm font-medium text-[#654c3d]">Download coming soon</p>
          )}
          <UpdatesSignup />
        </div>
        <figure className="mt-6 grid w-fit place-items-center rounded-2xl bg-[#f3f3f3] px-5 py-5 sm:justify-self-end">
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
      <footer className="mt-7 text-sm">
        <Link href="/clipscreen/roadmap" className="text-[#484848] hover:text-black">Roadmap</Link>
      </footer>
    </article>
  );
}
