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

        <section className="mb-16 h-[500px] w-full max-w-[920px] overflow-hidden bg-[#1a1a1a] p-5 max-[700px]:h-[440px] max-[700px]:p-3">
          <div className="grid h-full overflow-hidden rounded-[26px] border border-[#373c36] bg-[#181b17] text-white max-[620px]:rounded-[18px] min-[621px]:grid-cols-[118px_188px_1fr]">
            <aside className="border-r border-[#30352f] bg-[#20241f] p-4 max-[620px]:hidden">
              <p className="mb-7 text-[0.72rem] uppercase tracking-[0.18em] text-[#7d857a]">
                Folders
              </p>
              {["All", "Drafts", "Notes", "Life"].map((folder, index) => (
                <div
                  key={folder}
                  className={`mb-2 flex items-center justify-between rounded-[12px] px-3 py-2 text-[0.78rem] ${
                    index === 0
                      ? "bg-[#303630] text-[#f4f4ed]"
                      : "text-[#a5aca0]"
                  }`}
                >
                  <span>{folder}</span>
                  <span className="text-[#777f73]">{4 - index}</span>
                </div>
              ))}
            </aside>

            <aside className="border-r border-[#30352f] bg-[#1c201b] p-3 max-[620px]:hidden">
              <div className="mb-4 flex items-center justify-between">
                <p className="m-0 text-[0.74rem] uppercase tracking-[0.18em] text-[#7d857a]">
                  All Notes
                </p>
                <span className="relative h-8 w-8 rounded-full border border-[#3a4038] text-[#dfe3d7]">
                  <span className="absolute left-[9px] top-[8px] h-[9px] w-[9px] rounded-full border border-current" />
                  <span className="absolute left-[18px] top-[18px] h-[1px] w-[7px] rotate-45 bg-current" />
                </span>
              </div>

              {[
                ["For Faisal had a fire within him", "5/21/26"],
                ["The first time he listened", "5/20/26"],
                ["A small note before morning", "5/18/26"],
              ].map(([title, date], index) => (
                <article
                  key={title}
                  className={`mb-2 rounded-[16px] p-3 ${
                    index === 0
                      ? "bg-[#303630]"
                      : "border border-[#2b302a] bg-[#20251f]"
                  }`}
                >
                  <h2 className="mb-1 truncate text-[0.88rem] font-semibold leading-tight text-[#f2f2eb]">
                    {title}
                  </h2>
                  <p className="m-0 truncate text-[0.78rem] leading-5 text-[#9ca499]">
                    <span className="text-[#f0eee2]">{date}</span> and for the
                    first time he was ready...
                  </p>
                </article>
              ))}
            </aside>

            <section className="relative bg-[#f7f5ed] px-[clamp(1.5rem,4vw,3.6rem)] py-[clamp(2rem,5vw,4.8rem)] text-[#1d211b]">
              <div className="absolute right-4 top-4 flex items-center gap-1.5 text-[0.74rem] text-[#5b6258]">
                <span className="rounded-full border border-[#d5d8ce] px-2.5 py-1.5">
                  Aa
                </span>
                <span className="rounded-full border border-[#d5d8ce] px-2.5 py-1.5 font-semibold">
                  B<span className="italic">I</span>
                  <span className="underline">U</span>
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-[#d5d8ce]">
                  <span className="flex flex-col gap-[3px]">
                    <span className="h-1 w-1 rounded-full bg-current" />
                    <span className="h-1 w-1 rounded-full bg-current" />
                    <span className="h-1 w-1 rounded-full bg-current" />
                  </span>
                </span>
              </div>

              <div className="max-w-[22rem] pt-10">
                <p className="mb-4 text-[0.82rem] text-[#868b80]">5/21/26</p>
                <h2 className="mb-6 font-[var(--font-playfair)] text-[clamp(1.85rem,3.5vw,2.9rem)] font-normal leading-[1.08] text-[#171914]">
                  For Faisal had a fire within him
                </h2>
                <p className="text-[1.02rem] leading-[1.85] text-[#3c4238]">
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
