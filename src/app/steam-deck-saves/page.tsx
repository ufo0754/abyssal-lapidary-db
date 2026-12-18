import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { Gamepad2, Cloud, Wrench, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/steam-deck-saves", {
  title: "Abyssal Lapidary Steam Deck Controls, Steam Cloud Saves & V1.0.6 Fixes",
  description:
    "How to play Abyssal Lapidary on Steam Deck (controller layout & virtual keyboard tips), Steam Cloud save support, and V1.0.6 fixes for the second ending & Ore Workbench.",
});

const FAQS = [
  {
    q: "Does Abyssal Lapidary support Steam Cloud saves?",
    a: "Yes. Official SteamDB and Steam Store metadata confirm Steam Cloud save support for Abyssal Lapidary (App ID 3797790), allowing progress to sync across PC and Steam Deck.",
  },
  {
    q: "How do I fix controller or text input issues on Steam Deck?",
    a: "Some Steam Deck players report needing to adjust default controller layouts via the Quick Access Menu, switch to a community controller configuration, or invoke the on-screen virtual keyboard when entering text.",
  },
  {
    q: "Why did my second ending not trigger on an older build?",
    a: "Light Worm's Dec 14, 2026 V1.0.6 official Steam patch specifically fixed a bug where the second ending failed to trigger, along with Ore Workbench, Crusher, and Assembly Buyer quest block issues. Update via Steam before attending the coronation.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function SteamDeckSavesPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#38bdf8]">Steam Cloud · Steam Deck · V1.0.6 Troubleshooting</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Steam Deck Controls, Cloud Saves &amp; Bug Fixes
        </h1>
      </div>

      <GuideContext path="/steam-deck-saves" />

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Cloud className="h-5 w-5 text-[#38bdf8]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Steam Cloud &amp; Coronation Save</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Steam Cloud is enabled for App 3797790. Keep your automatic <code style={{ color: "var(--ap-text)" }}>Eve of the Coronation</code> save intact before testing endings.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Gamepad2 className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>Steam Deck &amp; Controller Roadmap</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Light Worm&apos;s Dec 17 roadmap confirmed native Controller &amp; Steam Deck support is in active development. In the meantime, tweak pointer sensitivity or community layouts via Quick Access Menu and use the virtual keyboard for text fields.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2.5" style={cardStyle}>
          <Wrench className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>V1.0.7 &amp; V1.0.6 Critical Fixes</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Dec 18 V1.0.7 cut RAM/VRAM &amp; disk usage, fixed Steam-connection stutters, and added a &ldquo;Return to Main Menu&rdquo; cancel button for slow save loads (building on V1.0.6&apos;s Ending 2 &amp; Ore Workbench fixes).
          </p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/patch-notes" className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90">
          Full Official Patch Notes <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/achievements" className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          31 Steam Achievements Tracker
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
