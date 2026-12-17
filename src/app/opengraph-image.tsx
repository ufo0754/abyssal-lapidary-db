import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "Abyssal Lapidary DB — Endings Tracker, Crusher, Gems & Awareness Wiki";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      padding: 76, color: "#f5f5f7", backgroundColor: "#0e0914",
      justifyContent: "space-between", borderLeft: "20px solid #a855f7",
    }}>
      <div style={{ display: "flex", alignItems: "center", color: "#c084fc", fontSize: 28, letterSpacing: 4 }}>
        INDEPENDENT GAME GUIDE · STEAM APP 3797790
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#d4c4e8", fontSize: 40 }}>Endings Tracker · Crusher &amp; Cuts · Awareness</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
        abyssallapidarydb.com
        <div style={{ display: "flex", marginLeft: 32, flexGrow: 1, height: 3, backgroundColor: "#4c1d95" }} />
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{ width: 14, height: 34, marginLeft: 10, backgroundColor: "#a855f7", transform: "skewX(-20deg)" }} />
        ))}
      </div>
    </div>,
    size
  );
}
