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
    <article className="clipscreen-landing grid max-w-[46rem] items-start gap-10 [text-shadow:none] min-[760px]:grid-cols-[1fr_11.5rem]">
      <div className="min-w-0">
        <h1 className="text-[clamp(1.75rem,8.4vw,3rem)] font-bold leading-[1.15] text-[#141414] min-[760px]:text-[clamp(2.5rem,5.3vw,3rem)]">
          Hi, this is ClipScreen.
        </h1>
        <div className="mt-6 space-y-6 text-[clamp(1.0625rem,2.5vw,1.25rem)] leading-[1.55] text-[#707074]">
          <p>it&apos;s a mac app i made for myself.</p>
          <p>
            a dead simple tool to clip your screen.<br />
            clip, copy, save
          </p>
          <p>
            native swift. local. free.<br />
            enjoy
          </p>
        </div>

        {getDownloadConfig() ? (
          <DownloadForm />
        ) : (
          <p className="mt-8 text-sm">Download coming soon</p>
        )}
        <footer className="mt-7 flex flex-wrap items-start gap-x-5 gap-y-3 text-[15px]">
          <Link href="/clipscreen/roadmap">Roadmap</Link>
          <UpdatesSignup />
        </footer>
      </div>
      <Image
        src="/clipscreen/macos-preview-stack-controls-last.png"
        alt="Three ClipScreen previews of abstract macOS wallpapers, with Copy and Save on the bottom preview"
        width={368}
        height={716}
        sizes="184px"
        className="h-auto w-[184px] max-[759px]:justify-self-center drop-shadow-[0_5px_9px_rgba(10,30,60,0.14)] min-[760px]:mt-2"
        priority
      />
    </article>
  );
}
