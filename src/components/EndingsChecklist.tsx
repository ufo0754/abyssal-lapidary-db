"use client";

import { trackGoal } from "./AnalyticsEvents";

import { useEffect, useState } from "react";
import { CheckCircle2, Circle, RotateCcw, Crown } from "lucide-react";

interface StepItem {
  id: string;
  hint: string;
  phase: "Side Story" | "Preparation" | "Coronation";
  title: string;
  detail: string;
}

const STEPS: StepItem[] = [
  {
    id: "pigment_mark",
    hint: "Finish the first optional commission",
    phase: "Side Story",
    title: "Pigment Master — Accept the Color Mark",
    detail: "Complete the Shrine Teal gem commission, visit the Great Library, and accept the Pigment Master's color mark before attending the coronation.",
  },
  {
    id: "perfumer_scents",
    hint: "Complete the second side story",
    phase: "Side Story",
    title: "Master Perfumer — Collect All 3 Scents",
    detail: "Gather all three required scents, including the scent linked to the black stele hidden inside the underground cave.",
  },
  {
    id: "eve_save",
    hint: "Keep a separate save before the ceremony",
    phase: "Preparation",
    title: "Confirm 'Eve of the Coronation' Safe Save",
    detail: "When confirming attendance, the game auto-creates an 'Eve of the Coronation' save—keep it intact so you can view both endings.",
  },
  {
    id: "go_home_3x",
    hint: "Make your final choice",
    phase: "Coronation",
    title: "Choose 'Go home' Three Times on the Throne",
    detail: "To unlock the secret 'Forget Me Not' ending (and keep playing in post-game with Awareness reset to 0), resist 'Stay on the throne' and pick 'Go home' 3 times.",
  },
];

const STORAGE_KEY = "al_endings_checklist_v1";

export function EndingsChecklist({ children }: { children?: React.ReactNode }) {
  const [reveal, setReveal] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved));
    } catch {}
  }, []);

  const toggle = (id: string) => {
    if (!checked[id]) trackGoal("ending_step_completed");
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const reset = () => {
    setChecked({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const doneCount = STEPS.filter((s) => checked[s.id]).length;
  const readyForSecret = checked.pigment_mark && checked.perfumer_scents;

  return (
    <>
    <section id="tracker"
      className="rounded-2xl border p-4 sm:p-6 space-y-4"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Crown className="h-5 w-5 text-[#a855f7]" />
          <div>
            <h2 className="text-base font-semibold sm:text-lg" style={{ color: "var(--ap-text)" }}>
              Coronation &amp; Secret Ending Tracker
            </h2>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              {STEPS.length - doneCount} of {STEPS.length} steps left · Saved on this device
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" aria-pressed={reveal} data-track="reveal_spoilers" onClick={() => setReveal(!reveal)} className="reveal">
            {reveal ? "Hide spoilers" : "Reveal spoilers"}
          </button>
          {reveal && <span
            className="rounded-full px-3 py-1 text-[11px] font-semibold"
            style={{
              backgroundColor: readyForSecret ? "rgba(48, 209, 88, 0.15)" : "var(--ap-recessed)",
              color: readyForSecret ? "#30d158" : "var(--ap-muted)",
            }}
          >
            {readyForSecret ? "Ready: Forget Me Not" : "Default: Boundless Black Pool"}
          </span>}
          <button
            type="button"
            data-skip-track onClick={() => { if (window.confirm("Reset all four checklist steps?")) reset(); }} disabled={!doneCount}
            className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium hover:opacity-80"
            style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      <progress value={doneCount} max={STEPS.length} aria-label="Ending checklist progress" />
      <div className="space-y-2.5">
        {STEPS.map((s) => {
          const isDone = !!checked[s.id];
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={isDone}
              data-track="ending_step" onClick={() => toggle(s.id)}
              className="flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition hover:opacity-95"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: isDone ? "#a855f7" : "var(--ap-border)",
              }}
            >
              {isDone ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#a855f7]" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--ap-muted)" }} />
              )}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                    {s.phase}
                  </span>
                  <span className={`text-xs font-semibold sm:text-sm ${isDone ? "line-through opacity-75" : ""}`} style={{ color: "var(--ap-text)" }}>
                    {reveal ? s.title : s.hint}
                  </span>
                </div>
                {reveal && <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
                  {s.detail}
                </p>}
              </div>
            </button>
          );
        })}
      </div>
    </section>
    <div hidden={!reveal} className="space-y-5">{children}</div>
    </>
  );
}
