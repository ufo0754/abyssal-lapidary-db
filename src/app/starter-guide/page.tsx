import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Rocket, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/starter-guide", {
  title: "Abyssal Lapidary Beginner Guide: Vermilion House First-Hour Workflow",
  description:
    "Step-by-step Abyssal Lapidary beginner guide: appraising raw ore, stripping waste rock, faceting gems, fulfilling Fathomholm client commissions, and preparing early for the secret ending.",
});

const FAQS = [
  {
    q: "What is the core gameplay loop in Abyssal Lapidary?",
    a: "Examine raw ore with your loupe, strip away waste rock, cut precise facets on the wheel, and set polished gems into custom jewellery for increasingly strange Fathomholm clients while managing Awareness and exploring Vermilion House.",
  },
  {
    q: "Can I change the jewellery design I am editing?",
    a: "Save your current design before leaving the editor. Once it is saved, discard the active edits to switch designs without losing the saved version.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function StarterGuidePage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#14b8a6]">Vermilion House · First-Hour Checklist</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Abyssal Lapidary Beginner Starter Guide
        </h1>
      </div>

      <GuideContext path="/starter-guide" />

      <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
        <div className="flex items-center gap-2">
          <Rocket className="h-5 w-5 text-[#14b8a6]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>5-Step Opening Workshop Loop</h2>
        </div>
        <ol className="space-y-2 text-xs leading-relaxed list-decimal pl-4" style={{ color: "var(--ap-muted)" }}>
          <li><strong style={{ color: "var(--ap-text)" }}>Appraise Before Cutting:</strong> Inspect each raw stone closely—every mineral behaves differently under your tools.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Recycle Scraps in the Crusher:</strong> Clear waste rock and dud geodes early to fund upgrades.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Prioritize Faceting &amp; Crusher Upgrades:</strong> Concave cuts and Pulverize rapidly increase jewellery value.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Watch Your Awareness:</strong> Pace dark abyssal commissions until you have purifying tools ready.</li>
          <li><strong style={{ color: "var(--ap-text)" }}>Do Not Rush the Coronation:</strong> Complete Pigment Master &amp; Master Perfumer side stories first if you want post-game play.</li>
        </ol>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/crusher-faceting" className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90">
          Crusher &amp; Faceting Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/endings" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Both Endings Walkthrough
        </Link>
      </div>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/awareness-steles">Awareness & steles</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
