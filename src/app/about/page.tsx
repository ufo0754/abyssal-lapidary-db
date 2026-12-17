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
      <h2 className="text-lg font-semibold">How to check a guide</h2>
      <p className="text-sm leading-relaxed">
        Ending choices follow community walkthroughs. The tracker only records your selections in this browser and cannot read your save file. Follow the linked sources on each guide for version details.
      </p>
      <p className="text-sm leading-relaxed">
        Check the <a className="underline" href="https://store.steampowered.com/app/3797790/">Steam store listing</a> for platform support.
        To report a discrepancy, <a className="underline" href={"mailto:" + SITE_CONFIG.email}>email us</a> with the page URL, game version and the step that differed.
      </p>
    </div>
  );
}
