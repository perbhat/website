import { readEmail, recordUpdateSignup } from "@/app/clipscreen/download-email";

export async function POST(request: Request) {
  const email = await readEmail(request);
  if (!email) return Response.json({ error: "Enter a valid email address." }, { status: 400 });

  const saved = await recordUpdateSignup(email).catch(() => null);
  if (!saved?.ok) {
    return Response.json({ error: "We couldn’t save your signup. Please try again." }, { status: 502 });
  }

  return new Response(null, { status: 204 });
}
