import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Gem, SlidersHorizontal, Wrench, Sparkles, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/gems-jewelry-buffs", {
  title: "Abyssal Lapidary Gems, Cutting Hardness & Jewelry Buffs Guide (V1.0.7)",
  description:
    "How to use V1.0.7 Storeroom & Codex ore filters, match chisels to mineral hardness/toughness, avoid shattering fragile stones, and equip faceted gems in jewelry for passive buffs in Abyssal Lapidary.",
});

const FAQS = [
  {
    q: "How do I filter ores and minerals in Abyssal Lapidary?",
    a: "Patch V1.0.7 (Dec 18, 2026) added ore filters to both the Codex (search by mineral name, colour family, and gem grade) and the Storeroom (unlocked by upgrading storage management).",
  },
  {
    q: "How do wearable jewelry buffs work?",
    a: "Setting cut gems into wearable jewelry grants passive workshop buffs or trade-offs—such as affecting ore processing speed, tool durability, XP gain, sale value, or mental awareness. V1.0.7 also fixed an older-save bug where Hauyne gem faceting bonuses failed to apply when worn.",
  },
  {
    q: "Why did my raw stone get stuck on the Gem Faceting Table?",
    a: "Update to V1.0.7 on Steam. Light Worm specifically fixed the bug where certain raw stones could not be faceted properly and softlocked players at the Gem Faceting Table, as well as camera lock bugs during the faceting tutorial.",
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

export default function GemsJewelryBuffsPage() {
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
        <p className="text-xs font-semibold text-[#a855f7]">
          V1.0.7 Ore Filters · Tool Hardness · Wearable Buffs
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Gems, Cutting Hardness &amp; Jewelry Buffs Guide
        </h1>
      </div>

      <GuideContext path="/gems-jewelry-buffs" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <SlidersHorizontal className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            V1.0.7 Storeroom &amp; Codex Ore Filters
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Official{" "}
            <a
              href="https://store.steampowered.com/news/app/3797790/view/392539724814746111"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Patch V1.0.7
            </a>{" "}
            introduced Codex filters (filter minerals by name, colour family, and gem grade) and Storeroom ore filters unlocked via storage management upgrades—plus fixed adjacent-ore misclicks in storage.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Wrench className="h-5 w-5 text-[#f59e0b]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Matching Tools to Hardness &amp; Toughness
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Always inspect raw ores with your head loupe before trimming. Community cutting guides recommend choosing point chisels vs. gouges according to each stone&apos;s hardness and toughness, and keeping a careful step gap on the grinding wheel to avoid fracturing fragile veins (like Phosphophyllite).
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Gem className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Wearable Jewelry Buffs &amp; Balance
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Slotting faceted gems into rings, necklaces, crowns, and earrings grants passive modifiers affecting processing speed, tool durability, XP gain, sale prices, or mental awareness. Note that anomalous stones like{" "}
            <Link href="/awareness-steles" className="underline font-medium">
              Hushstone
            </Link>{" "}
            inflict sensory penalties (Hearing Loss) rather than positive buffs. V1.0.7 adjusted Balance evaluation on necklaces, crowns, and earrings, improved cut previews, and fixed older-save Hauyne gem bonuses.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Sparkles className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Guild Dues &amp; Relic Payout Fixes (V1.0.7)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Running short on pocket cash when Guild Dues arrive? V1.0.7 now lets you withdraw money directly from your drawer before paying dues, and fixes missing payments after selling Relics.
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/crusher-faceting"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
        >
          Crusher &amp; 12 Concave Cuts Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/patch-notes"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Full V1.0.7 Patch Notes
        </Link>
        <Link
          href="/hushstone-guide"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Dedicated Hushstone Guide
        </Link>
        <Link
          href="/commissions-auctions"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Commissions &amp; Auctions
        </Link>
        <Link
          href="/achievements"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          31 Steam Achievements Tracker
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
