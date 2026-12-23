export const SITE_CONFIG = {
  name: "Abyssal Lapidary DB",
  fullName: "Abyssal Lapidary DB — Endings Tracker, Crusher, Gems & Awareness Wiki",
  url: "https://www.abyssallapidarydb.com",
  description:
    "Track both Abyssal Lapidary endings, recover a stuck Crusher job and check coronation saves with a free checklist, community guides and Steam patch links.",
  email: "hello@abyssallapidarydb.com",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID || "zxmflls0cc",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "3797790",
  indexNowKey: "5e9b3a7d2c1f4086b5e3d9a2c8f4b105",
  sisterSites: [] as { name: string; url: string }[],
};
