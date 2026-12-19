const SUPABASE_URL = "https://hclfnnewyxgkybeekzrq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_WHtQzE1ruI6leaC-605lGg_alrx0-rY";

export function insertRecord(table: string, data: Record<string, string>) {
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
