import { insertRecord } from "@/app/clipscreen/insert-record";

const dailyId = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

export async function POST(request: Request) {
  const id = await request.text();
  if (id.length !== 36 || !dailyId.test(id)) {
    return new Response(null, { status: 400 });
  }
  const result = await insertRecord("clipscreen_daily_activity", { daily_id: id }).catch(() => null);
  if (result?.ok) return new Response(null, { status: 204 });
  if (result?.status === 409) {
    const error = await result.json().catch(() => null);
    if (error?.code === "23505") return new Response(null, { status: 204 });
  }
  return new Response(null, { status: 503 });
}
