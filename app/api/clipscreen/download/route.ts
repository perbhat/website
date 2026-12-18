import { getDownloadConfig } from "@/app/clipscreen/download-config";

function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const config = getDownloadConfig();
  if (!config) return error("The Mac download is not available yet.", 503);

  const form = await request.json().catch(() => null);
  const email = typeof form?.email === "string" ? form.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return error("Enter a valid email address.", 400);
  }

  const asset = await fetch(
    `https://api.github.com/repos/perbhat/ClipScreen/releases/assets/${config.assetId}`,
    {
      cache: "no-store",
      headers: {
        Accept: "application/octet-stream",
        Authorization: `Bearer ${config.githubToken}`,
      },
    },
  ).catch(() => null);

  if (!asset?.ok || !asset.body || asset.headers.get("content-type")?.includes("json")) {
    await asset?.body?.cancel();
    return error("The download is temporarily unavailable. Please try again.", 502);
  }

  const recorded = await fetch(`${config.supabaseUrl}/rest/v1/rpc/clipscreen_record_download`, {
    method: "POST",
    headers: { apikey: config.supabaseKey, "Content-Type": "application/json" },
    body: JSON.stringify({ p_email: email }),
  }).catch(() => null);

  if (!recorded?.ok) {
    await asset.body.cancel();
    return error("We couldn’t save your email. Please try again.", 502);
  }

  return new Response(asset.body, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="ClipScreen.zip"',
    },
  });
}
