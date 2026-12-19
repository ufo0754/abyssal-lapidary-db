import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Crown, ShieldAlert, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/endings", {
  title: "Abyssal Lapidary Endings Guide: Forget Me Not Secret Ending & Boundless Black Pool",
  description:
    "How to unlock both endings in Abyssal Lapidary: Pigment Master color mark, Master Perfumer 3 scents & cave black stele, Eve of the Coronation safe save, and choosing 'Go home' 3 times for post-game.",
});

const FAQS = [
  {
    q: "Can you keep playing after finishing Abyssal Lapidary?",
    a: "Yes. Unlocking the secret 'Forget Me Not' ending resets Awareness to 0, returns you to Vermilion House, and lets you continue playing in post-game after the credits.",
  },
  {
    q: "How do I see both endings in a single playthrough?",
    a: "Confirming attendance for the coronation automatically creates an 'Eve of the Coronation' save file. Complete both the Pigment Master and Master Perfumer side stories beforehand, then reload that save to view both endings.",
  },
  {
    q: "What if the second ending still does not trigger?",
    a: "Check for version 1.0.6 or later before retrying. If a side story was incomplete when you accepted the invitation, return to an earlier save to finish it.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function EndingsPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#a855f7]">Coronation · Secret Ending · Post-Game</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Abyssal Lapidary All Endings Guide
        </h1>
        <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
          Spoilers for both endings, including The Boundless Black Pool.
        </p>
      </div>

      <GuideContext path="/endings" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-[#a855f7]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Ending 1: The Boundless Black Pool (Default)
            </h2>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Triggers if you skip either side story before the coronation, or if you pick <strong style={{ color: "var(--ap-text)" }}>&ldquo;Stay on the throne&rdquo;</strong> during the ceremony. Credits roll and return you to the main menu.
          </p>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-[#30d158]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Ending 2: Forget Me Not (Secret + Post-Game)
            </h2>
          </div>
          <ol className="space-y-1.5 text-xs leading-relaxed list-decimal pl-4" style={{ color: "var(--ap-muted)" }}>
            <li><strong style={{ color: "var(--ap-text)" }}>Pigment Master:</strong> Finish the Shrine Teal gem commission and accept the color mark in the Great Library.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Master Perfumer:</strong> Collect all 3 scents, including the scent from the black stele inside the cave.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>On the Throne:</strong> Repeatedly reject &ldquo;Stay on the throne&rdquo; and choose <strong style={{ color: "var(--ap-text)" }}>&ldquo;Go home&rdquo; three times</strong> to wake back in Vermilion House with Awareness reset to 0.</li>
          </ol>
        </section>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border p-4 text-xs" style={cardStyle}>
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" />
        <p style={{ color: "var(--ap-muted)" }}>
          <strong style={{ color: "var(--ap-text)" }}>Coronation Trigger &amp; Crown Requirements:</strong>{" "}
          Endings trigger after registering your <strong>Diamond Licence</strong> and resolving the cat&apos;s disappearance into &ldquo;The Hole.&rdquo; Community walkthroughs note the Assembly Buyer&apos;s coronation crown requires a <strong>Main Stone of Gem Level 8+</strong>, <strong>Exquisite</strong> quality, and an <strong>Ornate/Balanced</strong> design. Confirming attendance auto-creates an <code>Eve of the Coronation</code> save—keep it to unlock both endings safely.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90">
          Open Interactive Ending Tracker <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/awareness-steles" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Awareness, Hushstone &amp; Black Steles
        </Link>
      </div>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/patch-notes">Patch notes</Link>
        <Link className="underline underline-offset-2" href="/achievements">Achievements checklist</Link>
        <Link className="underline underline-offset-2" href="/steam-deck-saves">Steam Deck &amp; saves</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
