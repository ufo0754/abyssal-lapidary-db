import { GuideContext } from "@/components/GuideContext";
import Link from "next/link";
import { Crown, Hammer, Eye, Rocket, Monitor, Wrench } from "lucide-react";
import { EndingsChecklist } from "@/components/EndingsChecklist";
import { GuideFaq } from "@/components/GuideFaq";
import { SITE_CONFIG } from "@/lib/site";

const HOME_FAQS = [
  {
    q: "How do you unlock the secret 'Forget Me Not' ending in Abyssal Lapidary?",
    a: "Before attending the coronation, complete both the Pigment Master side story (accept the color mark in the Great Library after the Shrine Teal commission) and the Master Perfumer side story (collect all 3 scents including the cave black stele). On the throne, pick 'Go home' three times in a row to wake back in Vermilion House and unlock post-game play.",
  },
  {
    q: "What is the Eve of the Coronation save file?",
    a: "Confirming attendance for the coronation automatically creates an 'Eve of the Coronation' save file, allowing players to reload and experience both 'The Boundless Black Pool' and 'Forget Me Not' endings without starting a new playthrough.",
  },
  {
    q: "What are the PC system requirements for Abyssal Lapidary?",
    a: "Official Steam minimum specs require Windows 10 64-bit, Intel Core i5-8400 or AMD Ryzen 5 2600, 8 GB RAM, GTX 1650 / GTX 1060 6GB / RX 570 (4 GB VRAM), DirectX 12, and 10 GB storage.",
  },
  {
    q: "Does this checklist unlock an ending in my game?",
    a: "No. It remembers the steps you mark in this browser. Complete them in the game and keep your coronation save.",
  },
];

const HOME_FAQ_ENTITY = HOME_FAQS.map((f) => ({
  "@type": "Question",
  name: f.q,
  acceptedAnswer: { "@type": "Answer", text: f.a },
}));

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": SITE_CONFIG.url + "/#tool",
    isPartOf: { "@id": SITE_CONFIG.url + "/#website" },
    publisher: { "@id": SITE_CONFIG.url + "/#organization" },
    name: SITE_CONFIG.fullName,
    url: SITE_CONFIG.url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Web Browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: SITE_CONFIG.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ_ENTITY,
  },
];

const ICON_TILES = [
  { href: "/endings", icon: Crown, color: "#a855f7", label: "Endings", badge: "2" },
  { href: "/crusher-faceting", icon: Hammer, color: "#f59e0b", label: "Crusher", badge: "💎" },
  { href: "/awareness-steles", icon: Eye, color: "#ec4899", label: "Awareness", badge: "👁️" },
  { href: "/starter-guide", icon: Rocket, color: "#14b8a6", label: "Starter", badge: "Guide" },
  { href: "/system-requirements", icon: Monitor, color: "#38bdf8", label: "PC Specs", badge: "10 GB" },
  { href: "/patch-notes", icon: Wrench, color: "#30d158", label: "Patches", badge: "NEW" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />

      {/* Icon-First Minimal Hero */}
      <section className="space-y-3 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl" style={{ color: "var(--ap-text)" }}>
          Abyssal Lapidary DB.
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold" style={{ color: "var(--ap-muted)" }}>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>💎 Gems &amp; Cuts</span>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>👑 2 Endings</span>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>👁️ Awareness</span>
          <span className="rounded-full border px-3 py-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>🎮 Steam</span>
        </div>
      </section>

      {/* Clean 6-Tile Universal Icon Launcher */}
      <section aria-label="Abyssal Lapidary Guides" className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
        {ICON_TILES.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center justify-center gap-2 rounded-[22px] border p-3.5 text-center transition-all hover:scale-[1.02]"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform group-hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: item.color }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold" style={{ color: "var(--ap-text)" }}>{item.label}</span>
              <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ backgroundColor: "var(--ap-recessed)", color: "var(--ap-muted)" }}>
                {item.badge}
              </span>
            </Link>
          );
        })}
      </section>

      <EndingsChecklist />

      <GuideContext path="/" />

      <GuideFaq questions={HOME_FAQ_ENTITY} />
    </div>
  );
}
