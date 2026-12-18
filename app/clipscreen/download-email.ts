const SUPABASE_URL = "https://hclfnnewyxgkybeekzrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_WHtQzE1ruI6leaC-605lGg_alrx0-rY";

export function recordDownloadEmail(email: string, version: string) {
  return fetch(`${SUPABASE_URL}/rest/v1/clipscreen_downloads`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ email, version }),
  });
}
