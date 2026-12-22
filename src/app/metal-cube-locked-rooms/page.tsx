import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { KeyRound, Box, Award, ArrowRight } from "lucide-react";

export const metadata = pageMetadata("/metal-cube-locked-rooms", {
  title: "Abyssal Lapidary Locked Rooms, Gold Licence & Metal Cube (Colossal Atlas)",
  description:
    "How to unlock all three sealed doors in Vermilion House via the Gold Licence and Mason, and how to break the 2F pulsing Metal Cube (Hardness 4 / Toughness 1) to extract the Colossal Atlas relic.",
});

const FAQS = [
  {
    q: "How do you unlock the three sealed doors inside Vermilion House?",
    a: "Progress your shop reputation and guild standing until you obtain the Gold Licence. Once you hold the Gold Licence, speak to the Mason to unseal all three locked doors: the Jewellery Bench room, the personal resting room, and the second-floor storeroom.",
  },
  {
    q: "What chisel upgrade do you need to break the Metal Cube?",
    a: "Community walkthroughs report the upstairs pulsing Metal Cube has Hardness 4 and Toughness 1. Upgrade your Point Chisel to at least Hardness 3 at the upgrade station before attempting to carve down the outer casing.",
  },
  {
    q: "What is inside the Metal Cube, and who buys it?",
    a: "After carving away the Metal Cube shell with your upgraded Point Chisel, switch to pliers to extract the Colossal Atlas relic hidden inside. You can then report and hand over your discovery to Oliver the Relic Buyer.",
  },
  {
    q: "Can you miss the Metal Cube if you rush the coronation?",
    a: "Confirming the coronation automatically creates an 'Eve of the Coronation' save file (protected in V1.0.6+), and reaching the 'Forget Me Not' ending lets you keep playing post-game. Still, unlocking all rooms and checking the 2F storeroom before attending is the safest order.",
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

const ROOMS = [
  {
    room: "Jewellery Bench Room",
    unlock: "Gold Licence → Speak to the Mason",
    purpose: "Craft finished rings, necklaces, crowns, and earrings for customer commissions and passive wearable buffs.",
  },
  {
    room: "Personal Resting Room",
    unlock: "Gold Licence → Speak to the Mason",
    purpose: "Shop progression space inside Vermilion House tied to pacing days and story progression.",
  },
  {
    room: "2nd-Floor Storeroom",
    unlock: "Gold Licence → Speak to the Mason",
    purpose: "Contains expanded storage space and the mysterious pulsing Metal Cube holding the Colossal Atlas relic.",
  },
];

export default function MetalCubeLockedRoomsPage() {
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
        <p className="text-xs font-semibold text-[#f59e0b]">
          Gold Licence · Mason · Colossal Atlas Relic
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--ap-text)" }}
        >
          Locked Rooms, Gold Licence &amp; Metal Cube Guide
        </h1>
      </div>

      <GuideContext path="/metal-cube-locked-rooms" />

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-[#f59e0b]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Step 1: Obtain Gold Licence &amp; Call the Mason
            </h2>
          </div>
          <ol className="space-y-1.5 text-xs leading-relaxed list-decimal list-inside" style={{ color: "var(--ap-muted)" }}>
            <li>Keep completing early commissions and paying Guild Dues cleanly (V1.0.7 lets you pull funds directly from your drawer if short).</li>
            <li>Advance your workshop license tier until you secure the <strong style={{ color: "var(--ap-text)" }}>Gold Licence</strong>.</li>
            <li>Speak to the <strong style={{ color: "var(--ap-text)" }}>Mason</strong> to unlock all three sealed doors inside Vermilion House.</li>
            <li>Visit the second-floor storeroom immediately to inspect the pulsing Metal Cube.</li>
          </ol>
        </section>

        <section className="rounded-[22px] border p-6 space-y-2.5" style={cardStyle}>
          <div className="flex items-center gap-2">
            <Box className="h-5 w-5 text-[#a855f7]" />
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Step 2: Crack the Metal Cube (Colossal Atlas)
            </h2>
          </div>
          <ol className="space-y-1.5 text-xs leading-relaxed list-decimal list-inside" style={{ color: "var(--ap-muted)" }}>
            <li>Check the cube stats (community guides report <strong style={{ color: "var(--ap-text)" }}>Hardness 4 / Toughness 1</strong>).</li>
            <li>Upgrade your <strong style={{ color: "var(--ap-text)" }}>Point Chisel</strong> to at least <strong style={{ color: "var(--ap-text)" }}>Hardness 3</strong> at the upgrade bench.</li>
            <li>Carefully carve down the metal shell until the inner relic is exposed.</li>
            <li>Switch to <strong style={{ color: "var(--ap-text)" }}>pliers</strong> to extract the <strong style={{ color: "var(--ap-text)" }}>Colossal Atlas</strong> relic, then report it to <strong style={{ color: "var(--ap-text)" }}>Oliver the Relic Buyer</strong>.</li>
          </ol>
        </section>
      </div>

      <section className="rounded-[22px] border p-6 space-y-4" style={cardStyle}>
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-[#30d158]" />
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            All Three Locked Doors in Vermilion House
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[320px]">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--ap-border)" }}>
                <th className="py-2 pr-4 font-semibold" style={{ color: "var(--ap-text)" }}>Room</th>
                <th className="py-2 pr-4 font-semibold" style={{ color: "var(--ap-text)" }}>Unlock Requirement</th>
                <th className="py-2 font-semibold" style={{ color: "var(--ap-text)" }}>What It Unlocks</th>
              </tr>
            </thead>
            <tbody>
              {ROOMS.map((item) => (
                <tr key={item.room} style={{ borderBottom: "1px solid var(--ap-border)" }}>
                  <td className="py-2 pr-4 font-medium" style={{ color: "var(--ap-text)" }}>{item.room}</td>
                  <td className="py-2 pr-4" style={{ color: "var(--ap-muted)" }}>{item.unlock}</td>
                  <td className="py-2" style={{ color: "var(--ap-muted)" }}>{item.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/hushstone-guide"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
        >
          Hushstone Guide &amp; Crusher Warning <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/achievements"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Achievements Checklist
        </Link>
        <Link
          href="/endings"
          className="inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          Coronation &amp; Secret Ending
        </Link>
      </div>

      <GuideFaq questions={JSON_LD.mainEntity} />
    </div>
  );
}
