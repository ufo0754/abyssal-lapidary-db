import Link from "next/link";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/system-requirements", {
  title: "Abyssal Lapidary PC System Requirements (Official Steam Specs)",
  description:
    "Official Steam PC requirements for Abyssal Lapidary (App ID 3797790): Windows 10/11 64-bit, i5-8400 / Ryzen 5 2600, 8–16 GB RAM, GTX 1650 / RX 570 (4 GB VRAM) to RTX 4070, DX12, 10 GB storage.",
});

const FAQS = [
  {
    q: "How much storage and RAM does Abyssal Lapidary need?",
    a: "According to the official Steam store page, Abyssal Lapidary requires 10 GB of available storage, 8 GB RAM minimum (16 GB recommended), and a DirectX 12 GPU with at least 4 GB VRAM.",
  },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function SystemRequirementsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#38bdf8]">Official Steam Store Specs · App ID 3797790</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Abyssal Lapidary System Requirements
        </h1>
      </div>

      <GuideContext path="/system-requirements" />

      <section className="rounded-[22px] border p-6 overflow-x-auto" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[460px] text-left text-xs">
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
              <th className="py-2.5 pr-4 font-semibold">Component</th>
              <th className="py-2.5 pr-4 font-semibold">Minimum (Official Steam)</th>
              <th className="py-2.5 font-semibold">Recommended (Official Steam)</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <tr><td className="py-3 pr-4 font-semibold">OS</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Windows 10 (64-bit)</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>Windows 10 / 11 (64-bit)</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">CPU</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>Intel Core i5-8400 / AMD Ryzen 5 2600</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>Intel Core i5-10400 / AMD Ryzen 5 3600</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">RAM</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>8 GB RAM</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>16 GB RAM</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">GPU</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>GTX 1650 / GTX 1060 6GB / RX 570 (4 GB VRAM)</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>RTX 4070 / AMD Radeon RX 7900 XT</td></tr>
            <tr><td className="py-3 pr-4 font-semibold">DirectX &amp; Storage</td><td className="py-3 pr-4" style={{ color: "var(--ap-muted)" }}>DirectX 12 · 10 GB</td><td className="py-3" style={{ color: "var(--ap-muted)" }}>DirectX 12 · 10 GB</td></tr>
          </tbody>
        </table>
      </section>

      <nav aria-label="Related guides" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold">Related guides</span>
        <Link className="underline underline-offset-2" href="/patch-notes">Patch notes</Link>
        <Link className="underline underline-offset-2" href="/starter-guide">Getting started</Link>
      </nav>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
