import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Eye, Sparkles, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/awareness-steles", {
  title: "Abyssal Lapidary Awareness (Perception), Purification Spike, Hushstone & Steles",
  description:
    "How to get Hushstone in Abyssal Lapidary (Mineral Hunter at Quartz Licence), fix Crude Hushstone with the Unity Stele, Satin-White Lady commission (130% payout), Hearing Loss effect, plus Awareness & Black Steles.",
});

const FAQS = [
  {
    q: "How do you get Hushstone in Abyssal Lapidary, and what if you get Crude quality?",
    a: "Hushstone ('a mineral that steals sound') can be requested under the Special section of the Mineral Hunter once you reach the Quartz Licence. Because the Mineral Hunter's stock is RNG-based, getting a Crude Hushstone is common: wait for the hunter to return/refresh (or schedule their arrival) to order another, or grow additional Hushstone crystals on the upstairs Unity Stele to roll a higher-quality piece.",
  },
  {
    q: "What does Hushstone do in jewelry and what is the Satin-White Lady commission?",
    a: "When faceted and set into wearable jewelry, Hushstone inflicts Hearing Loss rather than a positive stat buff (similar to other sensory-penalty stones like Blindman's Candle). For the Satin-White Lady commission, craft an iron piece set with an Ordinary or better Hushstone to earn a 130% payout of base value.",
  },
  {
    q: "How do the Unity Stele and Catalyst Stele work in Abyssal Lapidary?",
    a: "Community guides describe two processing steles on the second floor of Vermilion House: the Unity Stele (activated with a Point-cut Diamond after reading its note) clones an existing rare specimen such as Crude Hushstone into three smaller crystals. The Catalyst Stele (activated with a Hexagonal Step-cut Benitoite after unlocking Additional Cuts III and its manuscript note) transforms multiple low-impurity (< 5% impurity) input stones into a single mineral inside accretion host rock—and is the only known source for all four Nostalgite entries needed for the Book of Stones 100% Codex achievement.",
  },
  {
    q: "Why is my Codex text garbled or scrambled in Abyssal Lapidary?",
    a: "Garbled or scrambled Codex text means your Awareness (Perception) is too high. Pet a cat, step away from anomalous abyssal commissions to lower stress, and go to bed to clear your head before attempting high-precision cuts.",
  },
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
            <li>• High Awareness triggers screen anomalies, whispers, shapes inside stones, footsteps in empty rooms, and <strong style={{ color: "var(--ap-text)" }}>garbled Codex text</strong>.</li>
            <li>• To clear garbled Codex entries, <strong style={{ color: "var(--ap-text)" }}>pet a cat</strong>, reduce stress, and go to bed before attempting high-precision cuts.</li>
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
            <li>• <strong style={{ color: "var(--ap-text)" }}>Hushstone (&ldquo;a mineral that steals sound&rdquo;):</strong> Unlocked via the <strong style={{ color: "var(--ap-text)" }}>Mineral Hunter&apos;s Special orders</strong> at <strong style={{ color: "var(--ap-text)" }}>Quartz Licence</strong>; inflicts <strong style={{ color: "var(--ap-text)" }}>Hearing Loss</strong> when worn in jewelry.</li>
          </ul>
        </section>
      </div>

      <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Hushstone Guide: How to Get It, Crude Quality Fix &amp; Satin-White Lady Commission
        </h2>
        <div className="grid gap-4 md:grid-cols-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <div className="space-y-1.5">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>1. Acquisition &amp; Fixing &ldquo;Crude&rdquo; Hushstone</p>
            <p>
              Order Hushstone from the <strong>Mineral Hunter</strong> under the <strong>Special</strong> request menu after reaching the <strong>Quartz Licence</strong>. Because hunter requests roll random quality, receiving a <em>Crude</em> piece is a common roadblock: either wait/schedule the Mineral Hunter to refresh for another order, or place your Crude Hushstone on the upstairs <strong>Unity Stele</strong> to grow extra crystals and roll Ordinary+ quality.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>2. Satin-White Lady Commission &amp; Sensory Penalty</p>
            <p>
              The <strong>Satin-White Lady</strong> commission asks for an <strong>iron piece</strong> set with an <strong>Ordinary or better Hushstone</strong> and pays <strong>130%</strong> of base value—always check quality at the workbench before cutting (inspect first with your Head Loupe via <code>F</code>). Unlike positive jewelry buffs, wearing faceted Hushstone causes <strong>Hearing Loss</strong> (similar to Blindman&apos;s Candle and Chromophages).
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-[22px] border p-6 space-y-3" style={cardStyle}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Stele Rites: Unity Stele &amp; Catalyst Stele (Community-Documented Mechanics)
        </h2>
        <div className="grid gap-4 md:grid-cols-2 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <div className="space-y-1.5">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>Unity Stele (Specimen Multiplication)</p>
            <p>
              Feed a rare specimen—such as <strong>Crude Hushstone</strong>—into the Unity Stele to grow additional smaller crystals from it. Community walkthroughs report that activating the Unity Stele requires a high-tier key stone such as a <strong>Diamond cut in a Point</strong>.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>Catalyst Stele (Stone Transformation)</p>
            <p>
              Activated with a <strong>Hexagonal Step-cut Benitoite</strong> (after unlocking <em>Additional Cuts III</em> and reading its manuscript note). Acts as a transformation engine taking multiple input stones (keep ore below <strong>5% impurity</strong>) to produce a single mineral inside accretion host rock. Community tests note output weights typically cap around <strong>~93g</strong>, and it is the <strong>only known source for all 4 Nostalgite entries</strong> required for the <em>Book of Stones</em> 100% Codex achievement.
            </p>
          </div>
        </div>
      </section>

      <Link href="/endings" className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90">
        See Full Coronation &amp; Secret Ending Steps <ArrowRight className="h-3.5 w-3.5" />
      </Link>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/hushstone-guide">Hushstone guide</Link>
        <Link className="underline underline-offset-2" href="/metal-cube-locked-rooms">Locked rooms &amp; Metal Cube</Link>
        <Link className="underline underline-offset-2" href="/starter-guide">Getting started</Link>
        <Link className="underline underline-offset-2" href="/crusher-faceting">Crusher & faceting</Link>
        <Link className="underline underline-offset-2" href="/gems-jewelry-buffs">Gems &amp; jewelry buffs</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
