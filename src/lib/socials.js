const LABELS = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  spotify: "Spotify",
  x: "X",
  threads: "Threads",
  website: "Website",
};

function normalizeUrl(platform, raw) {
  const val = String(raw || "").trim();
  if (!val) return "";
  if (val.startsWith("http://") || val.startsWith("https://")) return val;

  const clean = val.replace(/^@/, "");
  switch (platform) {
    case "instagram":
      return `https://instagram.com/${clean}`;
    case "tiktok":
      return `https://tiktok.com/@${clean}`;
    case "youtube":
      return `https://youtube.com/@${clean}`;
    case "x":
      return `https://x.com/${clean}`;
    case "threads":
      return `https://threads.net/@${clean}`;
    default:
      return `https://${val}`;
  }
}

export function parseSocialItems(rawLinks) {
  let obj = {};
  try {
    obj = typeof rawLinks === "string" ? JSON.parse(rawLinks) : rawLinks || {};
  } catch {
    obj = {};
  }

  const items = [];
  for (const [key, rawVal] of Object.entries(obj)) {
    const href = normalizeUrl(key.toLowerCase(), rawVal);
    if (!href) continue;
    const platform = key.toLowerCase();
    items.push({
      key: platform,
      label: LABELS[platform] || key,
      href,
    });
  }
  return items;
}
