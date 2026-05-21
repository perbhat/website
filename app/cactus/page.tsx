import Image from "next/image";
import Link from "next/link";

const DOWNLOAD_URL =
  "https://github.com/perbhat/pknotes/releases/download/cactus-v0.1.0/Cactus-0.1.0-arm64.dmg";

const notes = [
  {
    title: "Hey, I can see how important this is",
    date: "5/21/26",
    body: "Notes should feel fast, calm, and close to plain text.",
    folder: "Writing",
  },
  {
    title: "Ideas for Cactus",
    date: "5/20/26",
    body: "Markdown, folders, and the few controls that actually matter.",
    folder: "Notes",
  },
  {
    title: "Weekend list",
    date: "5/18/26",
    body: "Draft the release page and keep the editor out of the way.",
    folder: "Personal",
  },
];

export default function CactusPage() {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#efeee9] text-[#191b18] [text-shadow:none]">
      <main className="mx-auto flex min-h-screen w-full max-w-[1180px] flex-col px-6 py-7 max-[720px]:px-4">
        <nav className="flex items-center justify-between text-[0.86rem] text-[#6f746c]">
          <Link
            href="/"
            className="font-[var(--font-lora)] !text-[#4c5449] !no-underline hover:!text-[#191b18]"
          >
            Perbhat
          </Link>
          <a
            href={DOWNLOAD_URL}
            className="rounded-full border border-[#c8cbc2] bg-[#f8f7f2]/75 px-4 py-2 font-[var(--font-lora)] !text-[#191b18] !no-underline shadow-[0_1px_0_rgba(255,255,255,0.8)] transition hover:border-[#9ea595] hover:!text-[#191b18]"
          >
            Download
          </a>
        </nav>

        <section className="grid flex-1 items-center gap-12 py-14 max-[860px]:py-10 min-[861px]:grid-cols-[0.88fr_1.12fr]">
          <div className="max-w-[500px]">
            <div className="mb-7 flex items-center gap-4">
              <Image
                src="/cactus/cactus-logo.png"
                alt="Cactus app icon"
                width={56}
                height={56}
                priority
                className="rounded-[14px] shadow-[0_14px_30px_rgba(28,40,28,0.16)]"
              />
              <p className="m-0 font-[var(--font-lora)] text-[0.82rem] uppercase tracking-[0.18em] text-[#72786f]">
                Notes for Mac
              </p>
            </div>

            <h1 className="mb-6 font-[var(--font-playfair)] text-[clamp(4rem,12vw,8.2rem)] font-normal leading-[0.88] tracking-[0.01em] text-[#171914]">
              Cactus
            </h1>

            <p className="mb-8 max-w-[34rem] text-[clamp(1.35rem,3vw,2.05rem)] leading-[1.25] text-[#2d322b]">
              A lightweight Markdown notes app with the barebones: folders,
              fast writing, and plain text that stays yours.
            </p>

            <p className="mb-9 max-w-[30rem] text-[1.02rem] leading-[1.75] text-[#687064]">
              Unlike notes apps that slowly become project managers, Cactus
              keeps the surface quiet. It gives you just enough structure to
              find things again, then gets out of the page.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={DOWNLOAD_URL}
                className="inline-flex items-center justify-center rounded-full bg-[#171914] px-6 py-3 text-[0.96rem] font-medium !text-white !no-underline shadow-[0_14px_30px_rgba(23,25,20,0.18)] transition hover:bg-[#2c3129] hover:!text-white"
              >
                Download for Mac
              </a>
              <span className="text-[0.88rem] text-[#7a8077]">
                Apple silicon - signed DMG - v0.1.0
              </span>
            </div>
          </div>

          <div className="relative min-h-[520px] max-[860px]:min-h-[430px]">
            <div className="absolute inset-x-0 top-4 mx-auto h-[92%] max-w-[620px] rounded-[34px] border border-white/65 bg-[#20231f]/95 p-3 shadow-[0_28px_80px_rgba(31,38,28,0.28)] backdrop-blur-2xl max-[620px]:rounded-[24px] max-[620px]:p-2">
              <div className="grid h-full overflow-hidden rounded-[26px] border border-[#373c36] bg-[#181b17] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] max-[620px]:rounded-[19px] min-[621px]:grid-cols-[106px_168px_1fr]">
                <aside className="border-r border-[#30352f] bg-[#20241f] p-4 max-[620px]:hidden">
                  <p className="mb-7 text-[0.72rem] uppercase tracking-[0.18em] text-[#7d857a]">
                    Folders
                  </p>
                  {["All", "Drafts", "Notes", "Life"].map(
                    (folder, index) => (
                      <div
                        key={folder}
                        className={`mb-2 flex items-center justify-between gap-2 rounded-[12px] px-3 py-2 text-[0.78rem] ${
                          index === 0
                            ? "bg-[#303630] text-[#f4f4ed]"
                            : "text-[#a5aca0]"
                        }`}
                      >
                        <span className="min-w-0 truncate">{folder}</span>
                        <span className="shrink-0 text-[#777f73]">
                          {4 - index}
                        </span>
                      </div>
                    ),
                  )}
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
                  <div className="space-y-2">
                    {notes.map((note, index) => (
                      <article
                        key={note.title}
                        className={`rounded-[16px] p-3 ${
                          index === 0
                            ? "bg-[#303630]"
                            : "border border-[#2b302a] bg-[#20251f]"
                        }`}
                      >
                        <h2 className="mb-1 truncate text-[0.88rem] font-semibold leading-tight text-[#f2f2eb]">
                          {note.title}
                        </h2>
                        <p className="m-0 truncate text-[0.78rem] leading-5 text-[#9ca499]">
                          <span className="text-[#f0eee2]">{note.date}</span>{" "}
                          {note.body}
                        </p>
                        <p className="mt-2 text-[0.78rem] text-[#8e9689]">
                          <span className="mr-2 inline-block h-2.5 w-3 rounded-[2px] border border-current" />
                          {note.folder}
                        </p>
                      </article>
                    ))}
                  </div>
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

                  <div className="max-w-[33rem] pt-8">
                    <p className="mb-4 text-[0.82rem] text-[#868b80]">
                      5/21/26
                    </p>
                    <h2 className="mb-6 font-[var(--font-playfair)] text-[clamp(2.1rem,3.5vw,3rem)] font-normal leading-[1.04] text-[#171914]">
                      Notes without ceremony
                    </h2>
                    <p className="mb-5 text-[1.02rem] leading-[1.85] text-[#3c4238]">
                      Cactus keeps the note itself in the center. Markdown is
                      there when you need it, hidden when you do not, and never
                      louder than the sentence you are writing.
                    </p>
                    <p className="text-[1.02rem] leading-[1.85] text-[#3c4238]">
                      No dashboards. No inbox rituals. No ceremony around the
                      act of getting a thought down.
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 border-t border-[#d5d2c8] py-10 text-[#485044] min-[760px]:grid-cols-3">
          {[
            ["Markdown underneath", "Your notes stay readable, portable, and boring in the best way."],
            ["Lightweight by default", "Folders, search, formatting, and a writing surface that leaves room to think."],
            ["Made for quiet work", "A Mac app with just enough polish to feel intentional, not precious."],
          ].map(([title, body]) => (
            <div key={title}>
              <h3 className="mb-2 text-[1rem] font-semibold text-[#20241f]">
                {title}
              </h3>
              <p className="m-0 text-[0.95rem] leading-[1.65] text-[#687064]">
                {body}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
