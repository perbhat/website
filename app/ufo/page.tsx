import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UFO Meet Pet",
  description: "A cartoon UFO desktop pet that beams you into Google Meet meetings.",
};

const DOWNLOAD_URL =
  "https://github.com/perbhat/ufo-meet-pet/releases/latest/download/UFO.Meet.Pet-0.1.0-arm64.dmg";

export default function UfoPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 24,
        background: "#fff",
      }}
    >
      <a
        href={DOWNLOAD_URL}
        style={{
          display: "inline-block",
          minWidth: 220,
          minHeight: 64,
          padding: "0 36px",
          lineHeight: "58px",
          textAlign: "center",
          color: "#fff",
          fontSize: 20,
          fontWeight: 900,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          textDecoration: "none",
          textShadow: "0 2px 0 rgba(120, 40, 0, 0.45)",
          border: "3px solid #151821",
          borderRadius: 16,
          background: "linear-gradient(180deg, #ff9c54 0 48%, #ff7019 49%)",
          boxShadow: [
            "inset 0 -10px 0 rgba(0, 0, 0, 0.22)",
            "inset 0 3px 0 rgba(255, 255, 255, 0.42)",
            "0 7px 0 #1f1822",
            "0 14px 26px rgba(220, 90, 20, 0.38)",
          ].join(", "),
        }}
      >
        Download
      </a>
    </div>
  );
}
