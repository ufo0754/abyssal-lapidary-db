"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Circle, RotateCcw, Trophy } from "lucide-react";

interface AchItem {
  id: string;
  name: string;
  category: "Licence" | "Ending" | "Official Highlight" | "Community Tip";
  note: string;
}

const ITEMS: AchItem[] = [
  { id: "silver_licence", name: "Silver Licence", category: "Licence", note: "Official Steam achievement — reach Silver guild licence tier." },
  { id: "gold_licence", name: "Gold Licence", category: "Licence", note: "Official Steam achievement — advance to Gold guild licence tier." },
  { id: "quartz_licence", name: "Quartz Licence", category: "Licence", note: "Official Steam achievement — unlock the Quartz licence progression tier." },
  { id: "black_pool", name: "The Boundless Black Pool", category: "Ending", note: "Official Steam achievement — trigger the default coronation ending (or choose 'Stay on the throne')." },
  { id: "forget_me_not", name: "Forget Me Not", category: "Ending", note: "Official Steam achievement — finish Pigment Master + Master Perfumer side stories, then pick 'Go home' 3 times on the throne." },
  { id: "red_of_desire", name: "The Red of Desire", category: "Official Highlight", note: "Official Steam highlighted achievement." },
  { id: "first_cervical", name: "The First Cervical Vertebra", category: "Official Highlight", note: "Official Steam highlighted achievement." },
  { id: "my_precious", name: "My Precious", category: "Official Highlight", note: "Official Steam highlighted achievement." },
  { id: "for_a_king", name: "For a King", category: "Official Highlight", note: "Official Steam highlighted achievement." },
  { id: "book_of_stones", name: "The Book of Stones", category: "Official Highlight", note: "Official Steam highlighted achievement." },
  { id: "cat_both", name: "Pet the Cat (Both States)", category: "Community Tip", note: "Community-reported secret interaction — pet the workshop cat in both of its states." },
  { id: "colossal_atlas", name: "Discover Colossal Atlas & Perfect Glass", category: "Community Tip", note: "Community-reported exploration & crafting milestones (find Colossal Atlas; obtain glass rated 'Perfect' or better)." },
];

const STORAGE_KEY = "al_achievements_v1";

export function AchievementChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {}
  }, []);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const reset = () => {
    setDone({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const count = ITEMS.filter((i) => done[i.id]).length;

  return (
    <section
      className="rounded-[24px] border p-6 space-y-5"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-[#f59e0b]" />
          <div>
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              Key Achievements &amp; Milestones Tracker
            </h2>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              31 total Steam achievements · {count}/{ITEMS.length} tracked key milestones saved locally
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-medium hover:opacity-80"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {ITEMS.map((item) => {
          const checked = !!done[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="flex items-start gap-2.5 rounded-2xl border p-3.5 text-left transition hover:opacity-95"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: checked ? "#f59e0b" : "var(--ap-border)",
              }}
            >
              {checked ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--ap-muted)" }} />
              )}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`text-xs font-semibold ${checked ? "line-through opacity-75" : ""}`} style={{ color: "var(--ap-text)" }}>
                    {item.name}
                  </span>
                  <span className="rounded-full border px-2 py-0.5 text-[10px]" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                    {item.category}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                  {item.note}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
