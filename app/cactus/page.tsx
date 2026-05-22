import Image from "next/image";
import Link from "next/link";

const DOWNLOAD_URL =
  "https://github.com/perbhat/website/releases/download/cactus-v0.1.0/Cactus-0.1.0-arm64.dmg";

export default function CactusPage() {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white [text-shadow:none]">
      <main className="w-full px-14 py-12 font-sans max-[700px]:px-6 max-[700px]:py-8">
        <nav className="mb-14 flex gap-8 text-[1.12rem] leading-none max-[700px]:mb-12 max-[700px]:text-[1.05rem]">
          <Link
            href="/"
            className="!text-[#1677ff] underline decoration-2 underline-offset-4 hover:!text-[#0058d8]"
          >
            home
          </Link>
          <a
            href={DOWNLOAD_URL}
            className="!text-[#1677ff] underline decoration-2 underline-offset-4 hover:!text-[#0058d8]"
          >
            download
          </a>
        </nav>

        <div className="mb-10 flex items-center gap-5">
          <Image
            src="/cactus/cactus-logo.png"
            alt="Cactus app icon"
            width={48}
            height={48}
            priority
            className="rounded-[14px]"
          />
        </div>

        <h1 className="mb-10 max-w-[760px] text-[clamp(2.85rem,4.4vw,4rem)] font-black leading-[0.95] tracking-normal text-[#111]">
          hi, this is cactus.
        </h1>

        <div className="max-w-[760px] text-[clamp(1.35rem,2.1vw,2rem)] leading-[1.5] tracking-normal text-[#858585]">
          <p className="mb-12">it&apos;s a mac app i made for myself.</p>

          <p className="mb-12">
            one simple, clean place for markdown notes - folders, search, and
            just enough formatting to stay out of your way.
          </p>

          <p className="mb-12">
            all local.
            <br />
            markdown-based.
            <br />
            barebones. enjoy.
          </p>
        </div>

        <a
          href={DOWNLOAD_URL}
          className="mb-14 inline-flex rounded-[12px] bg-[#f5f5f5] px-7 py-4 text-[1.12rem] leading-none !text-[#9b9b9b] !no-underline transition-colors hover:bg-[#e9e9e9] hover:!text-[#777] max-[700px]:text-[1.05rem]"
        >
          download
        </a>

        <section className="mb-16 h-[500px] w-full max-w-[920px] overflow-hidden rounded-[28px] border border-[#30332f] bg-[#191a18] shadow-[0_22px_60px_rgba(0,0,0,0.22)] dark:border-[#dedede] dark:bg-[#f5f5f5] dark:shadow-[0_22px_60px_rgba(0,0,0,0.08)] max-[700px]:h-[440px]">
          <div className="relative h-full overflow-hidden bg-[#1b1e1a] text-[#e7e4dc] dark:bg-[#f5f5f5] dark:text-[#424248]">
            <aside className="absolute bottom-3 left-3 top-3 w-[210px] rounded-[20px] bg-[#20241f] px-5 py-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)] dark:bg-[#f1f2f3] dark:shadow-[0_18px_50px_rgba(0,0,0,0.12)] max-[620px]:hidden">
              <div className="mb-7 flex items-center justify-between">
                <p className="m-0 [font-family:var(--font-lora)] text-[1.02rem] font-bold text-[#f3f1ea] dark:text-[#33343a]">
                  All Notes
                </p>
                <span className="relative h-5 w-5 text-[#a5aaa2] dark:text-[#8e9197]">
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
                  className={`mb-3 rounded-[14px] px-4 py-3 [font-family:var(--font-lora)] ${
                    index === 0 ? "bg-[#303630] dark:bg-[#e4e4e7]" : ""
                  }`}
                >
                  <h2 className="mb-1 truncate text-[0.88rem] font-bold leading-tight text-[#f2f0e9] dark:text-[#3c3c42]">
                    {title}
                  </h2>
                  <p className="m-0 truncate text-[0.78rem] font-semibold leading-5 text-[#a5aca0] dark:text-[#8d8f95]">
                    <span className="text-[#f0eee2] dark:text-[#4b4c51]">
                      {date}
                    </span>{" "}
                    No additional text
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-[0.78rem] font-semibold text-[#9da598] dark:text-[#9a9ca2]">
                    <span className="inline-block h-2.5 w-3 rounded-[2px] border-2 border-current" />
                    Notes
                  </p>
                </article>
              ))}
            </aside>

            <section className="relative h-full pl-[260px] pr-10 pt-20 max-[620px]:pl-8 max-[620px]:pr-8">
              <div className="absolute right-4 top-4 flex items-center gap-2 text-[0.92rem] text-[#c5c8bf] dark:text-[#a1a2a7]">
                <span className="rounded-full border border-[#3d423b] px-2.5 py-1.5 dark:border-[#d5d8ce]">
                  Aa
                </span>
                <span className="rounded-full border border-[#3d423b] px-2.5 py-1.5 font-semibold dark:border-[#d5d8ce]">
                  B<span className="italic">I</span>
                  <span className="underline">U</span>
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-[#3d423b] dark:border-[#d5d8ce]">
                  <span className="flex flex-col gap-[3px]">
                    <span className="h-1 w-1 rounded-full bg-current" />
                    <span className="h-1 w-1 rounded-full bg-current" />
                    <span className="h-1 w-1 rounded-full bg-current" />
                  </span>
                </span>
              </div>

              <div className="max-w-[620px]">
                <h2 className="[font-family:var(--font-lora)] text-[clamp(2.25rem,4vw,4rem)] font-bold leading-[1.12] text-[#f2f0e9] dark:text-[#3e3e44]">
                  For Faisal had a fire within him
                </h2>
                <p className="mt-7 max-w-[520px] [font-family:var(--font-lora)] text-[1.22rem] leading-[1.8] text-[#c7c3ba] dark:text-[#55565c]">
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
