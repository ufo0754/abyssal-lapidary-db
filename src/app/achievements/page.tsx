import { AchievementChecklist } from "@/components/AchievementChecklist";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/achievements", {
  title: "Abyssal Lapidary Achievements Guide (31 Steam Trophies & Endings Tracker)",
  description:
    "Track 12 key milestones from Abyssal Lapidary's 31 Steam achievements (App 3797790), including Silver/Gold/Quartz licences, The Boundless Black Pool, and Forget Me Not secret ending.",
});

const FAQS = [
  {
    q: "How many Steam achievements does Abyssal Lapidary have?",
    a: "According to the official Steam Store page (App ID 3797790), Abyssal Lapidary includes 31 Steam achievements spanning guild licence tiers, crafting milestones, secret interactions, and both coronation endings.",
  },
  {
    q: "How do I unlock Black Cat, White Cat and Fragile and Fair?",
    a: "For Black Cat, White Cat, pet your cat in Vermilion House both before and after its state changes around the late-game disappearance event. For Fragile and Fair, extract an impurity-free Phosphophyllite without shattering the crystal.",
  },
  {
    q: "Can I unlock both ending achievements in one playthrough?",
    a: "Yes. Complete both the Pigment Master and Master Perfumer side stories before confirming coronation attendance—the game creates an automatic 'Eve of the Coronation' save so you can reload and unlock both The Boundless Black Pool and Forget Me Not.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#f59e0b]">31 Official Steam Achievements · Local Progress Tracker</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Abyssal Lapidary Achievements Guide
        </h1>
      </div>

      <GuideContext path="/achievements" />

      <AchievementChecklist />

      <section
        className="rounded-[22px] border p-5 space-y-2.5"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
          Notable Challenge &amp; Collection Achievements (Community-Verified)
        </h2>
        <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Black Cat, White Cat:</strong> Pet the Vermilion House cat in both of its states (before and after its state shifts around the late-game &ldquo;The Hole&rdquo; disappearance event).</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>Fragile and Fair:</strong> Carefully extract an impurity-free <strong>Phosphophyllite</strong> without fracturing its fragile crystal structure.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>As Good as New:</strong> Repair a damaged piece of ore until its Breakage reaches 0.</li>
          <li>• <strong style={{ color: "var(--ap-text)" }}>The Book of Stones:</strong> Reach 100% Mineral Codex completion across all 89+ cataloged minerals and faceted gems.</li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/endings" className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90">
          Full Endings Walkthrough <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/steam-deck-saves" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Steam Deck &amp; Cloud Save Guide
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
