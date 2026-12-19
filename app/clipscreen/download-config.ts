export function getDownloadConfig() {
  const assetId = process.env.CLIPSCREEN_RELEASE_ASSET_ID ?? "904938051";
  const githubToken = process.env.CLIPSCREEN_DOWNLOAD_TOKEN;

  if (!assetId || !/^\d+$/.test(assetId) || !githubToken) return null;
  return { assetId, githubToken, build: "9", version: process.env.CLIPSCREEN_RELEASE_VERSION || "1.6" };
}

export function fetchArchive(config: NonNullable<ReturnType<typeof getDownloadConfig>>) {
  return fetch(
    `https://api.github.com/repos/perbhat/ClipScreen/releases/assets/${config.assetId}`,
    {
      cache: "no-store",
      headers: {
        Accept: "application/octet-stream",
        Authorization: `Bearer ${config.githubToken}`,
      },
    },
  ).catch(() => null);
}
