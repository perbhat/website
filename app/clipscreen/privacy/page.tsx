import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ClipScreen Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <article className="clipscreen-landing space-y-5 text-base leading-relaxed text-zinc-300 [text-shadow:none]">
      <Link href="/clipscreen" className="text-sm">← ClipScreen</Link>
      <h1 className="text-3xl font-semibold text-white">Privacy policy</h1>
      <p>
        ClipScreen uses screen recording permission to take screenshots when
        you ask. It processes them on your Mac and never uploads them.
      </p>
      <p>
        Share usage statistics is on by default and can be turned off in
        ClipScreen settings. If you take a screenshot, the app sends a random
        ID that changes each UTC day so we can count active installs. We store
        the ID and the date. The app doesn’t send screenshots, email addresses,
        or device details with this report. Our hosting provider receives the IP
        address as part of the web request. We don’t store it in the usage records.
      </p>
      <p>
        To track downloads, we store your email address, the app version and
        the download time in Supabase. Downloading doesn’t sign you up for
        emails.
      </p>
      <p>
        Vercel hosts this site. We use{" "}
        <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a>{" "}
        to count visits.
      </p>
      <p>
        For questions or to request deletion of your email,{" "}
        <a href="https://x.com/perbhatk">contact Perbhat on X</a>.
      </p>
    </article>
  );
}
