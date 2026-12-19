import { normalizeEmail } from "./email-address";

import { insertRecord } from "./insert-record";

export async function readEmail(request: Request) {
  const form = await request.json().catch(() => null);
  return normalizeEmail(form?.email);
}

export function recordDownloadEmail(email: string, version: string) {
  return insertRecord("clipscreen_downloads", { email, version });
}

export function recordUpdateSignup(email: string) {
  return insertRecord("clipscreen_update_signups", { email });
}
