import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cactus - Perbhat",
  description: "Cactus is a lightweight Markdown notes app for Mac.",
};

export default function CactusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
