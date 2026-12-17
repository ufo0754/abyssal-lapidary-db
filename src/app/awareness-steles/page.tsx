import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Eye, Sparkles, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/awareness-steles", {
  title: "Abyssal Lapidary Awareness (Perception), Purification Spike, Hushstone & Steles",
  description:
    "How Awareness (Perception) triggers hallucinations in Abyssal Lapidary, how to manage it with the Purification Spike blueprint, and why Black Steles matter for the Master Perfumer side story.",
});

const FAQS = [
  {
    q: "What happens when Awareness / Perception gets high in Abyssal Lapidary?",
    a: "Handling anomalous abyssal minerals raises Awareness, causing hallucinations, visual glitches, whispers, and approaching footsteps inside Vermilion House. Pace dark-stone work and craft purifying tools like the Purification Spike blueprint to keep your workshop manageable.",
  },
  {
    q: "Where do Black Steles come in for story progression?",
    a: "Interacting with hidden Black Steles—such as the stele inside the underground cave—is required to collect the Master Perfumer's three scents needed for the secret 'Forget Me Not' ending.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function AwarenessStelesPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#ec4899]">Perception · Hallucinations · Side Stories</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Awareness, Hushstone &amp; Steles Guide
        </h1>
      </div>

      <GuideContext path="/awareness-steles" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-[#ec4899]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Managing Awareness (Perception)</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• Working anomalous crimson-veined and abyssal minerals steadily raises Awareness/Perception.</li>
            <li>• High Awareness triggers screen anomalies, whispers, shapes inside stones, and footsteps in empty rooms.</li>
            <li>• Unlock and craft the <strong style={{ color: "var(--ap-text)" }}>Purification Spike</strong> blueprint and pace abyssal commissions to avoid getting overwhelmed.</li>
          </ul>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#a855f7]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Hushstone &amp; Black Steles</h2>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Black Steles:</strong> Explore hidden caves and sealed chambers around Fathomholm to locate Black Steles tied to the Master Perfumer questline.</li>
            <li>• <strong style={{ color: "var(--ap-text)" }}>Hushstone &amp; Rare Ores:</strong> Handle rare anomalous specimens carefully so workshop conditions stay stable while pursuing strange high-reputation clients.</li>
          </ul>
        </section>
      </div>

      <Link href="/endings" className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90">
        See Full Coronation &amp; Secret Ending Steps <ArrowRight className="h-3.5 w-3.5" />
      </Link>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/starter-guide">Getting started</Link>
        <Link className="underline underline-offset-2" href="/crusher-faceting">Crusher & faceting</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
