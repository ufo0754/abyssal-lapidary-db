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
  { href: "/endings", icon: Crown, label: "Endings" },
  { href: "/crusher-faceting", icon: Hammer, label: "Crusher" },
  { href: "/awareness-steles", icon: Eye, label: "Awareness" },
  { href: "/starter-guide", icon: Rocket, label: "Starter" },
  { href: "/system-requirements", icon: Monitor, label: "PC Specs" },
  { href: "/patch-notes", icon: Wrench, label: "Patches" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl atelier px-4 py-5 sm:px-6 sm:py-7 space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />

      {/* Icon-First Minimal Hero */}
      <section className="cover">
        <p>The lapidary’s field journal</p>
        <h1>Abyssal Lapidary DB.</h1>
        <p className="cover-purpose">Track your progress toward secret endings. Reveal hints only when you need them.</p>
        <a href="#tracker">Ending tracker <span aria-hidden="true">↓</span></a>
      </section>

      {/* Clean 6-Tile Universal Icon Launcher */}
      <section aria-label="Abyssal Lapidary Guides" className="launchers">
        {ICON_TILES.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="guide-tile">
              <Icon size={19} aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </section>

      <EndingsChecklist>
        <GuideContext path="/" />
        <GuideFaq questions={HOME_FAQ_ENTITY} />
      </EndingsChecklist>
    </div>
  );
}
