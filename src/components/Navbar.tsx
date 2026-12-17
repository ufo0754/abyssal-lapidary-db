import Link from "next/link";
import { Gem } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/endings", label: "Endings" },
  { href: "/crusher-faceting", label: "Crusher & Cuts" },
  { href: "/awareness-steles", label: "Awareness" },
  { href: "/starter-guide", label: "Starter" },
  { href: "/patch-notes", label: "Patches" },
];

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{ backgroundColor: "var(--ap-nav-bg)", borderColor: "var(--ap-border)" }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight" style={{ color: "var(--ap-text)" }}>
          <Gem className="h-5 w-5 text-[#a855f7]" />
          <span className="text-sm sm:text-base">Abyssal Lapidary DB</span>
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-xs font-medium transition hover:opacity-80" style={{ color: "var(--ap-muted)" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
