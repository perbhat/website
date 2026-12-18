export function getDownloadConfig() {
  const assetId = process.env.CLIPSCREEN_RELEASE_ASSET_ID;
  const githubToken = process.env.CLIPSCREEN_DOWNLOAD_TOKEN;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!assetId || !/^\d+$/.test(assetId) || !githubToken || !supabaseUrl || !supabaseKey) {
    return null;
  }

  return { assetId, githubToken, supabaseUrl, supabaseKey };
}
