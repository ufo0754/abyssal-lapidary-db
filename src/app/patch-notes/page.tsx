import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { ExternalLink } from "lucide-react";

export const metadata = pageMetadata("/patch-notes", {
  title: "Abyssal Lapidary Patch Notes (Dec 2026): V1.0.7 Ore Filters, V1.0.6 Crusher & Roadmap",
  description:
    "Track official Steam updates for Abyssal Lapidary (App ID 3797790): Dec 18 V1.0.7 (Storeroom/Codex ore filters, RAM/VRAM optimization, Crusher & Hauyne fixes), Dec 17 150k roadmap (Steam Deck/Controller in dev), and Dec 14 V1.0.6.",
});

const FAQS = [
  {
    q: "What changed in Abyssal Lapidary Patch V1.0.7 (Dec 18, 2026)?",
    a: "V1.0.7 added Storeroom and Codex ore filters (by name, colour family, and gem grade), reduced RAM/VRAM and disk usage, added 7 SFX sliders and Invert Mouse Y-Axis, let players withdraw drawer money for Guild Dues, added a cancel button for slow save loads, and fixed Crusher double-click collection, Faceting Table softlocks, Hauyne gem bonuses, and achievement re-unlocking after reset.",
  },
  {
    q: "How do I update Abyssal Lapidary to fix the Crusher and Assembly Buyer quest block?",
    a: "Restart Steam to download the Dec 14, 2026 official patch (and any newer hotfixes) automatically from Steam. Never download unofficial patch archives.",
  },
  {
    q: "Will a manual save overwrite Eve of the Coronation?",
    a: "In version 1.0.6 the game creates a separate save when you confirm attendance. Ordinary manual saves and autosaves leave this file intact.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const UPDATES = [
  { source: "https://store.steampowered.com/news/app/3797790/view/392539724814746111", date: "Dec 18, 2026", title: "December 18 Patch (V1.0.7): Ore Filters & Memory Performance Optimisation", note: "Added Storeroom & Codex ore filters, reduced RAM/VRAM & install size, added 7 SFX sliders + Invert Y-Axis, drawer withdrawal for Guild Dues, cancel slow save loads, and fixed Crusher double-click storage, Faceting Table softlocks, Hauyne bonuses, Relic payments, and achievement resets." },
  { source: "https://store.steampowered.com/news/app/3797790/view/392539724814745629", date: "Dec 17, 2026", title: "150,000 Lapidaries Have Joined the Vermilion House! (Roadmap)", note: "Light Worm reported 150,000+ copies sold in launch week and confirmed Controller & Steam Deck support in active development, VRAM optimization, expanded mod support, and future jewelry display showcases." },
  { source: "https://store.steampowered.com/news/app/3797790/view/716798261583677061", date: "Dec 14, 2026", title: "Dec. 14 Patch: Crusher Fixes + Assembly Buyer Quest Block", note: "Version 1.0.6 fixes the blocked Crusher queue, the second ending and the Assembly Buyer dialogue. It also adds concave cuts and a protected coronation save." },
  { source: "https://store.steampowered.com/news/app/3797790/view/716798261583676126", date: "Dec 11, 2026", title: "Dec. 11 Patch: Fixes & Known Issues FAQ", note: "Version 1.0.5 covers launch issues and achievement fixes. The subsequent 1.0.6 patch addresses the Crusher and second ending." },
  { source: "https://store.steampowered.com/news/app/3797790/view/716798169982173231", date: "Dec 9–10, 2026", title: "Official Steam Launch ($17.99 / 12% Launch Discount)", note: "Full release on Steam PC (App ID 3797790)." },
];

export default function PatchNotesPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#30d158]">Steam App ID 3797790 · Light Worm / XD</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Abyssal Lapidary Patch Notes &amp; Official News
        </h1>
      </div>

      <GuideContext path="/patch-notes" />

      <section className="space-y-3">
        {UPDATES.map((u) => (
          <article key={u.title} className="rounded-[22px] border p-5 space-y-1.5" style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}><a className="underline underline-offset-4" href={u.source}>{u.title}</a></h2>
              <span className="text-xs" style={{ color: "var(--ap-muted)" }}>{u.date}</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{u.note}</p>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <a href="https://store.steampowered.com/news/app/3797790" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Official Steam Patch News <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a href="https://steamdb.info/app/3797790/patchnotes/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          SteamDB Patch History <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/gems-jewelry-buffs">Gems &amp; jewelry buffs</Link>
        <Link className="underline underline-offset-2" href="/crusher-faceting">Crusher & faceting</Link>
        <Link className="underline underline-offset-2" href="/endings">Endings</Link>
        <Link className="underline underline-offset-2" href="/achievements">Achievements</Link>
        <Link className="underline underline-offset-2" href="/steam-deck-saves">Steam Deck &amp; saves</Link>
        <Link className="underline underline-offset-2" href="/system-requirements">PC requirements</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
