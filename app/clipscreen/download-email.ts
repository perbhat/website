const SUPABASE_URL = "https://hclfnnewyxgkybeekzrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_WHtQzE1ruI6leaC-605lGg_alrx0-rY";

export async function readEmail(request: Request) {
  const form = await request.json().catch(() => null);
  const email = typeof form?.email === "string" ? form.email.trim().toLowerCase() : "";
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

function saveEmail(table: string, data: { email: string; version?: string }) {
  return fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(data),
  });
}


export function recordDownloadEmail(email: string, version: string) {
  return saveEmail("clipscreen_downloads", { email, version });
}

export function recordUpdateSignup(email: string) {
  return saveEmail("clipscreen_update_signups", { email });
}
