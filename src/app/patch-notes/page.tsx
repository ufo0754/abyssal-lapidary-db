import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import { ExternalLink } from "lucide-react";

export const metadata = pageMetadata("/patch-notes", {
  title: "Abyssal Lapidary Patch Notes (Dec 2026): Crusher Fixes, Quest Block & Milestones",
  description:
    "Track official Steam updates for Abyssal Lapidary (App ID 3797790): Dec 17 150,000 Lapidaries milestone, Dec 14 Crusher Fixes & Assembly Buyer Quest Block, Dec 11 Fixes & Known Issues FAQ.",
});

const FAQS = [
  {
    q: "How do I update Abyssal Lapidary to fix the Crusher and Assembly Buyer quest block?",
    a: "Restart Steam to download the Dec 14, 2026 official patch (and any newer hotfixes) automatically from Steam. Never download unofficial patch archives.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const UPDATES = [
  { date: "Dec 17, 2026", title: "150,000 Lapidaries Have Joined the Vermilion House!", note: "Official milestone celebration from Light Worm & XD as over 150,000 players entered Fathomholm in launch week." },
  { date: "Dec 14, 2026", title: "Dec. 14 Patch: Crusher Fixes + Assembly Buyer Quest Block", note: "Resolved Crusher bugs and fixed the Assembly Buyer quest progression block." },
  { date: "Dec 11, 2026", title: "Dec. 11 Patch: Fixes & Known Issues FAQ", note: "Early post-launch stability fixes and developer known-issues FAQ." },
  { date: "Dec 9–10, 2026", title: "Official Steam Launch ($17.99 / 12% Launch Discount)", note: "Full release on Steam PC (App ID 3797790)." },
];

export default function PatchNotesPage() {
  const cardStyle: React.CSSProperties = { backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#30d158]">Steam App ID 3797790 · Light Worm / XD</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Abyssal Lapidary Patch Notes &amp; Official News
        </h1>
      </div>

      <section className="space-y-3">
        {UPDATES.map((u) => (
          <article key={u.title} className="rounded-[22px] border p-5 space-y-1.5" style={cardStyle}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold sm:text-base" style={{ color: "var(--ap-text)" }}>{u.title}</h2>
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

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
