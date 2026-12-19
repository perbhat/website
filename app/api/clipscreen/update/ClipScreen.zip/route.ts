import { createHash } from "node:crypto";
import { fetchArchive, getDownloadConfig } from "@/app/clipscreen/download-config";

// Keep digests of previous releases so users can skip versions.
// This separates in-app updates from first downloads, not per-user authentication.
const releaseDigests = new Set([
  "ad464b2958a92b3ecd9ce0adaf3686e5c560a350f44079f4d1bdd074746cb456",
  "94c95c5909f77c0e28faf778e080c136f2e933caba3fae91e03f491c6af0ef06",
]);

export async function GET(request: Request) {
  const key = request.headers.get("X-ClipScreen-Update");
  if (!key || !releaseDigests.has(createHash("sha256").update(key).digest("hex"))) {
    return new Response(null, { status: 403 });
  }

  const config = getDownloadConfig();
  if (!config || new URL(request.url).searchParams.get("build") !== config.build) {
    return new Response(null, { status: 404 });
  }

  const asset = await fetchArchive(config);
  if (!asset?.ok || !asset.body || asset.headers.get("content-type")?.includes("json")) {
    return new Response(null, { status: 502 });
  }
  return new Response(asset.body, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="ClipScreen.zip"',
    },
  });
}
