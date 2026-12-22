import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { VolumeX, AlertTriangle, Sparkles, Scale, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/hushstone-guide", {
  title: "Abyssal Lapidary Hushstone Guide: Stats, Crusher Warning & Satin-White Lady",
  description:
    "Complete Hushstone guide for Abyssal Lapidary: Hardness 4 / Toughness 4 stats, Mineral Hunter order at Quartz Licence, Crusher Pulverizing warning, Unity Stele reroll, and 130% Satin-White Lady commission.",
});

const FAQS = [
  {
    q: "Where do you get Hushstone in Abyssal Lapidary?",
    a: "Community guides report that Hushstone becomes available through the Mineral Hunter under the Special order menu once you hold the Quartz Licence. Because the Mineral Hunter rolls random quality, keep checking on refresh if your first specimen rolls Crude.",
  },
  {
    q: "Why did the Crusher destroy my Hushstone?",
    a: "If Pulverizing is enabled on the Crusher, the machine grinds up Hushstone instead of preserving usable ore chunks. Turn Pulverizing off before loading Hushstone into the Crusher, and check that your game is updated to V1.0.7 to avoid the ore collection softlock.",
  },
  {
    q: "What are Hushstone's mineral stats in Abyssal Lapidary?",
    a: "Community-documented tables list Hushstone as a dark corundum mineral with Hardness 4, Toughness 4, Gem Grade 3, and a base value of 2.2 per unit. Upgrade your chisels to match before trimming raw waste rock.",
  },
  {
    q: "How do you fix a Crude Hushstone for the Satin-White Lady commission?",
    a: "The Satin-White Lady commission requires an iron piece set with an Ordinary or better Hushstone for a 130% payout. If yours rolled Crude, either re-order from the Mineral Hunter after a refresh or grow additional crystals on the upstairs Unity Stele (community guides report activating it with a Point-cut Diamond).",
  },
  {
    q: "What effect does wearing Hushstone in jewelry have?",
    a: "When slotted as the main stone in wearable jewelry, Hushstone inflicts Hearing Loss (+1) and raises your Awareness rather than granting a passive crafting speed or sale bonus.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const STAT_ROWS = [
  { label: "Mineral Family", value: "Dark corundum (sound-absorbing)" },
  { label: "Hardness / Toughness", value: "4 / 4 (community-documented)" },
  { label: "Gem Grade", value: "3" },
  { label: "Base Value", value: "2.2 per unit" },
  { label: "Unlock Source", value: "Mineral Hunter → Special menu (Quartz Licence)" },
  { label: "Jewelry Main-Stone Effect", value: "Hearing Loss +1 · Raises Awareness" },
  { label: "Key Commission", value: "Satin-White Lady (Iron + Ordinary+ → 130% payout)" },
];

export default function HushstoneGuidePage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#ec4899]">
          Mineral Hunter · Crusher Safety · Satin-White Lady
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Abyssal Lapidary Hushstone Guide
        </h1>
      </div>

      <GuideContext path="/hushstone-guide" />

      {/* Critical Crusher Warning */}
      <section
        className="rounded-[22px] border p-5 space-y-2"
        style={{
          backgroundColor: "var(--ap-surface)",
          borderColor: "rgba(236,72,153,0.45)",
        }}
      >
        <div className="flex items-center gap-2 text-[#ec4899]">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <h2 className="text-base font-semibold">
            Crusher Warning: Turn OFF Pulverizing Before Processing Hushstone
          </h2>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          If you drop Hushstone into the Crusher with{" "}
          <strong style={{ color: "var(--ap-text)" }}>Pulverizing enabled</strong>, the
          machine will grind the stone down instead of preserving workable pieces. Always
          toggle Pulverizing <strong style={{ color: "var(--ap-text)" }}>off</strong> first,
          upgrade your tools to handle Hardness 4 / Toughness 4, and update to{" "}
          <a
            href="https://store.steampowered.com/news/app/3797790/view/392539724814746111"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Patch V1.0.7
          </a>{" "}
          so crushed ore transfers cleanly into storage.
        </p>
      </section>

      {/* Pure HTML Quick Reference Table */}
      <section className="rounded-[22px] border p-6 space-y-4" style={cardStyle}>
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Hushstone Stats &amp; Requirements (Community-Verified Reference)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[320px]">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <th className="py-2 pr-4 font-semibold" style={{ color: "var(--ap-text)" }}>
                  Property
                </th>
                <th className="py-2 font-semibold" style={{ color: "var(--ap-text)" }}>
                  Value / Detail
                </th>
              </tr>
            </thead>
            <tbody>
              {STAT_ROWS.map((row) => (
                <tr key={row.label} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="py-2 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>
                    {row.label}
                  </td>
                  <td className="py-2" style={{ color: "var(--ap-muted)" }}>
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Two-Column Action Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#38bdf8]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              1. How to Obtain &amp; Fix &ldquo;Crude&rdquo; Quality
            </h2>
          </div>
          <ol className="space-y-1.5 text-xs leading-relaxed list-decimal list-inside" style={{ color: "var(--ap-muted)" }}>
            <li>Reach the <strong style={{ color: "var(--ap-text)" }}>Quartz Licence</strong> to unlock Special orders from the Mineral Hunter.</li>
            <li>Request Hushstone (&ldquo;feeds on vibrations and swallows every sound&rdquo;) from the Special menu.</li>
            <li>Inspect the stone with your Head Loupe (<code>F</code>) before trimming waste rock.</li>
            <li>If it rolls <strong style={{ color: "var(--ap-text)" }}>Crude</strong>, wait for the hunter to refresh and re-order—or multiply it on the upstairs <strong style={{ color: "var(--ap-text)" }}>Unity Stele</strong> (Point-cut Diamond activation reported in community guides) for another quality roll.</li>
          </ol>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <VolumeX className="h-5 w-5 text-[#ec4899]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              2. Satin-White Lady &amp; Hearing Loss Effect
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Commission spec:</strong> Craft an <strong style={{ color: "var(--ap-text)" }}>iron</strong> jewelry piece using an <strong style={{ color: "var(--ap-text)" }}>Ordinary or better</strong> Hushstone.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Payout:</strong> Community reports confirm <strong style={{ color: "var(--ap-text)" }}>130%</strong> of base value upon delivery.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Wearable risk:</strong> Equipping Hushstone as the main gem applies <strong style={{ color: "var(--ap-text)" }}>Hearing Loss +1</strong> and pushes <strong style={{ color: "var(--ap-text)" }}>Awareness</strong> upward—pair carefully with Purification Spike planning.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Tool check:</strong> Upgrade point chisels/gouges to match Hardness 4 before cutting so you do not merely chip the surface.</li>
          </ul>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/awareness-steles"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
        >
          Awareness, Unity &amp; Catalyst Steles <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/crusher-faceting"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Crusher &amp; Faceting Fixes
        </Link>
        <Link
          href="/commissions-auctions"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Commissions &amp; Auctions Guide
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
