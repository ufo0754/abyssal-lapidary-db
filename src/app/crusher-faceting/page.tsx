import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Hammer, Gem, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/crusher-faceting", {
  title: "Abyssal Lapidary Crusher, Pulverize Perk & Concave Faceting Guide",
  description:
    "Fix a stuck Crusher after a batch, expand capacity from 45 to 105 kg and unlock 12 concave cuts in Abyssal Lapidary. Includes the Steam 1.0.6 fix.",
});

const FAQS = [
  {
    q: "What does the Crusher Pulverize perk do in Abyssal Lapidary?",
    a: "Upgrading the Crusher to unlock Pulverize lets you break down higher-tier stones like diamonds and rubies into raw crafting materials such as diamond fragments and corundum.",
  },
  {
    q: "Which faceting cuts increase gem Allure and value?",
    a: "Unlocking advanced concave cutting upgrades on the Faceting Table—such as Heart, Ginkgo, and Crescent cuts—helps maximize gem Allure and client payout.",
  },
  {
    q: "How many concave cuts can I unlock?",
    a: "The three upgrade tiers add four methods each, for twelve in total. Version 1.0.6 also adds a grooving step and 36 matching settings. Check the setting before committing a valuable stone.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function CrusherFacetingPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f59e0b]">Workshop Loop · Crusher · Faceting Table</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Crusher, Pulverize &amp; Faceting Guide
        </h1>
      </div>

      <GuideContext path="/crusher-faceting" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Crusher &amp; Pulverize Upgrades</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Recycle Waste Rock:</strong> Feed unwanted rocks and low-value geodes into the Crusher to keep inventory clean and recover materials.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Pulverize Perk:</strong> Breaks down high-tier stones (such as diamonds and rubies) into diamond fragments and corundum.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>V1.0.7 &amp; V1.0.6 Patch Fixes:</strong> Version 1.0.7 (Dec 18) fixed crushed ore failing to enter storage when double-clicking &ldquo;Collect Crushed Ore&rdquo; and raw stones getting stuck on the Faceting Table; Version 1.0.6 fixed fragment collection and leftover ore after an early discard.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Gem className="h-5 w-5 text-[#a855f7]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Faceting Table &amp; Concave Cuts</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Appraise First:</strong> Inspect raw ores with your head loupe before stripping waste rock so you do not ruin high-value veins.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Concave Cuts:</strong> Progressing Faceting Table upgrades unlocks specialty cuts (Heart, Ginkgo, Crescent) that boost gem Allure and sale value.</li>
          </ul>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/awareness-steles" className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90">
          Awareness &amp; Purification Spike <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/gems-jewelry-buffs" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Gems, Hardness &amp; Jewelry Buffs
        </Link>
        <Link href="/patch-notes" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          V1.0.7 &amp; V1.0.6 Patch Notes
        </Link>
      </div>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/starter-guide">Getting started</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
