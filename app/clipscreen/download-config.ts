export function getDownloadConfig() {
  const assetId = process.env.CLIPSCREEN_RELEASE_ASSET_ID ?? "902224619";
  const githubToken = process.env.CLIPSCREEN_DOWNLOAD_TOKEN;

  if (!assetId || !/^\d+$/.test(assetId) || !githubToken) return null;
  return { assetId, githubToken, version: process.env.CLIPSCREEN_RELEASE_VERSION || "1.4.1" };
}
