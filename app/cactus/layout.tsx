import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cactus - Perbhat",
  description:
    "Cactus is a lightweight Markdown notes app for people who want barebones, local notes without the ceremony.",
};

export default function CactusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
