import type { Metadata } from "next";
import Image from "next/image";
import { CACTUS_DOWNLOAD_URL, CACTUS_VERSION } from "../config";

export const metadata: Metadata = {
  title: "Download Cactus",
  description: "Download Cactus, a native mac app for writing markdown.",
};

export default function CactusDownloadPage() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-white px-6 [text-shadow:none]">
      <div className="flex flex-col items-center gap-6">
        <Image
          src="/cactus/cactus-logo.png"
          alt="Cactus"
          width={64}
          height={64}
          priority
          className="rounded-[14px]"
        />
        <span className="text-[1.35rem] font-semibold tracking-tight text-[#111]">
          cactus
        </span>
        <a
          href={CACTUS_DOWNLOAD_URL}
          className="inline-flex min-w-[200px] items-center justify-center rounded-[10px] bg-[#111] px-6 py-3 text-[1rem] !text-white !no-underline transition-colors hover:bg-black"
        >
          Download
        </a>
        <p className="text-[0.78rem] text-[#bbb]">
          macOS · Apple Silicon · v{CACTUS_VERSION}
        </p>
      </div>
    </div>
  );
}
