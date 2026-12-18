import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getDownloadConfig } from "./download-config";
import { DownloadForm } from "./download-form";

// Read the release token from the deployment environment on each request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ClipScreen",
  description: "Capture an area or your whole screen, then copy or save it from a preview in the corner.",
};

export default function ClipScreenPage() {
  return (
    <article className="clipscreen-landing text-center text-white [text-shadow:none]">
      <figure className="relative mx-auto mb-10 aspect-[2/1] w-full max-w-[20rem]">
        {/* Show the first and last cards from the native preview stack. */}
        <Image
          src="/clipscreen/macos-preview-stack-controls-last.png"
          alt="A screenshot preview in ClipScreen"
          width={368}
          height={716}
          className="absolute top-[5%] left-[3%] aspect-[368/228] h-auto w-[56%] -rotate-[9deg] object-cover object-top drop-shadow-xl"
          priority
        />
        <Image
          src="/clipscreen/macos-preview-stack-controls-last.png"
          alt="Copy and Save controls on a screenshot"
          width={368}
          height={716}
          className="absolute right-[3%] bottom-[5%] aspect-[368/228] h-auto w-[56%] rotate-[7deg] object-cover object-bottom drop-shadow-xl"
          priority
        />
      </figure>
      <h1 className="text-[clamp(2.5rem,12vw,3.25rem)] leading-tight font-semibold tracking-[-0.025em]">
        ClipScreen
      </h1>
      <p className="mt-2 text-lg leading-normal text-[#acacb3]">Simple, free screenshots for Mac.</p>
      {getDownloadConfig() ? (
        <DownloadForm />
      ) : (
        <p className="mt-8 text-sm">Download coming soon</p>
      )}
      <footer className="mt-6 text-sm">
        <Link href="/clipscreen/privacy">Privacy policy</Link>
      </footer>
    </article>
  );
}
