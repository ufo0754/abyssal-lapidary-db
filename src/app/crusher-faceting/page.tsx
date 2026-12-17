import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Hammer, Gem, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/crusher-faceting", {
  title: "Abyssal Lapidary Crusher, Pulverize Perk & Concave Faceting Guide",
  description:
    "How to use and upgrade the Crusher in Abyssal Lapidary (Pulverize perk for diamond fragments & corundum, expanded batch capacity) and maximize gem Allure with concave cuts (Heart, Ginkgo, Crescent).",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f59e0b]">Workshop Loop · Crusher · Faceting Table</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Crusher, Pulverize &amp; Faceting Guide
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Crusher &amp; Pulverize Upgrades</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Recycle Waste Rock:</strong> Feed unwanted rocks and low-value geodes into the Crusher to keep inventory clean and recover materials.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Pulverize Perk:</strong> Breaks down high-tier stones (such as diamonds and rubies) into diamond fragments and corundum.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Dec 14 Patch Fixes:</strong> Official Steam patches expanded Crusher capacity and resolved early Crusher bugs.</li>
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
        <Link href="/patch-notes" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Dec 14 Crusher Patch Notes
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
