import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ShieldCheck, Gavel, Sparkles, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/commissions-auctions", {
  title: "Abyssal Lapidary Commissions, Auctions & Allure Guide (Prevent Lost Gems)",
  description:
    "How to protect commission gems from accidental crushing, pick the right cut shapes and metals, prioritize Allure vs raw cash, use Auctions for giant high-grade gems, and exit the jewellery editor safely.",
});

const FAQS = [
  {
    q: "How do I avoid ruining or accidentally crushing a commission gem?",
    a: "Always read the customer commission brief before inspecting, trimming, or loading any stone into the Crusher. Double-check required mineral quality (for example, Ordinary+ Hushstone for the Satin-White Lady), required metal type, and cut shape—and turn Crusher Pulverizing OFF on rare ores.",
  },
  {
    q: "When should I send a gem to Auction instead of selling directly?",
    a: "Community tips recommend reserving giant, high-grade faceted gems for Auctions to push final sale multipliers higher than standard counter sales, while fulfilling story and high-Allure commissions first to unlock better patrons.",
  },
  {
    q: "Why should I prioritize Allure over raw cash early on?",
    a: "Allure attracts higher-tier visitors and unlocks prestigious commissions inside Vermilion House. Taking slightly lower immediate cash on key commissions often pays back faster through rare orders and auction access.",
  },
  {
    q: "How do I switch jewellery designs if the editor won't let me leave?",
    a: "Per the official Steam troubleshooting FAQ: save the current jewellery design first, then discard the active edits to exit editing mode and switch to another design safely.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const CHECKLIST = [
  {
    step: "1. Read commission specs first",
    detail: "Verify mineral name, minimum quality grade, required cut shape, and requested metal (e.g., iron for the Satin-White Lady) before touching a chisel.",
  },
  {
    step: "2. Inspect with Head Loupe (F)",
    detail: "Locate hidden veins and flaws first so you preserve maximum carat weight for high-grade commissions or Auctions.",
  },
  {
    step: "3. Protect from Crusher Pulverizing",
    detail: "Never run commission or rare minerals through Pulverizing mode. Use V1.0.7 Storeroom/Codex ore filters to tag and isolate quest stones.",
  },
  {
    step: "4. Save before switching designs",
    detail: "If the jewellery bench refuses to change designs, save the current piece first, then discard active edits to leave edit mode cleanly.",
  },
];

export default function CommissionsAuctionsPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "var(--ap-surface)",
    borderColor: "var(--ap-border)",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#38bdf8]">
          Cut Shapes · Metals · Allure · Auctions
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Commissions, Auctions &amp; Allure Guide
        </h1>
      </div>

      <GuideContext path="/commissions-auctions" />

      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-[22px] border p-5 space-y-2" style={cardStyle}>
          <ShieldCheck className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Protect Quest Stones
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Read the brief before cutting. Check minimum quality, shape, and metal—and isolate rare specimens like{" "}
            <Link href="/hushstone-guide" className="underline font-medium">
              Hushstone
            </Link>{" "}
            away from Crusher Pulverizing mode.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2" style={cardStyle}>
          <Sparkles className="h-5 w-5 text-[#a855f7]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Allure Over Raw Cash
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            High-Allure commissions bring higher-tier patrons into Vermilion House, creating stronger long-term payouts than chasing short-term counter cash alone.
          </p>
        </section>

        <section className="rounded-[22px] border p-5 space-y-2" style={cardStyle}>
          <Gavel className="h-5 w-5 text-[#f59e0b]" />
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
            Save Giants for Auctions
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            Keep unusually large, high-grade faceted gems for Auctions to maximize bidding returns rather than offloading them at routine counter prices.
          </p>
        </section>
      </div>

      <section className="rounded-[22px] border p-6 space-y-4" style={cardStyle}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
          Pre-Delivery Commission Checklist
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[320px]">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <th className="py-2 pr-4 font-semibold" style={{ color: "var(--ap-text)" }}>Step</th>
                <th className="py-2 font-semibold" style={{ color: "var(--ap-text)" }}>What to Verify</th>
              </tr>
            </thead>
            <tbody>
              {CHECKLIST.map((row) => (
                <tr key={row.step} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="py-2 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>{row.step}</td>
                  <td className="py-2" style={{ color: "var(--ap-muted)" }}>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
          Editor lock workaround cited from the official{" "}
          <a
            href="https://store.steampowered.com/news/app/3797790/view/716798261583676126"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Steam troubleshooting FAQ
          </a>
          . For V1.0.7 Guild Dues drawer withdrawal and Relic payout fixes, see{" "}
          <Link href="/patch-notes" className="underline">
            Patch Notes
          </Link>
          .
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/gems-jewelry-buffs"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
        >
          Gems &amp; Jewelry Buffs Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/metal-cube-locked-rooms"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Locked Rooms &amp; Metal Cube
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
