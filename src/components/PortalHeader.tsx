import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PortalHeaderProps {
  title: string;
  subtitle: string;
  active: "home" | "student" | "tutor" | "admin";
}

const NAV_ITEMS = [
  { key: "home", label: "Home", href: "/" },
  { key: "student", label: "Student", href: "/student" },
  { key: "tutor", label: "Tutor", href: "/tutor" },
  { key: "admin", label: "Admin", href: "/admin" },
] as const;

export function PortalHeader({ title, subtitle, active }: PortalHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-[#ea8a24] hover:text-[#0f233c]"
            aria-label="Back to home"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ea8a24]">
              Najma &amp; Sons
            </p>
            <h1 className="text-xl font-bold text-[#0f233c]">{title}</h1>
            <p className="text-xs text-slate-500">{subtitle}</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = item.key === active;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={
                  isActive
                    ? "rounded-full bg-[#0f233c] px-4 py-2 text-xs font-semibold text-white"
                    : "rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#ea8a24] hover:text-[#ea8a24]"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
