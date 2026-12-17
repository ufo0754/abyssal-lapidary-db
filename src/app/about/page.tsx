import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: "About Abyssal Lapidary DB",
  description: `About ${SITE_CONFIG.name} — independent community wiki and interactive endings checklist for Abyssal Lapidary on Steam.`,
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-4">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>About {SITE_CONFIG.name}</h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} is an independent, fan-made companion resource for <strong>Abyssal Lapidary</strong> (Steam App ID {SITE_CONFIG.steamAppId}, developed by Light Worm and published by XD). We are not affiliated with the developer or publisher. All guides prioritize verified Steam store notes, official patch announcements, and clearly labeled community walkthroughs.
      </p>
    </div>
  );
}
