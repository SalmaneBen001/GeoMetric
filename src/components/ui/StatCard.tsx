import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  heading: string;
  stat: string;
  tone: "rose" | "blue" | "emerald" | "violet" | "amber";
}

const tones = {
  rose: "border-rose-200 bg-rose-50 text-rose-600",
  blue: "border-blue-200 bg-blue-50 text-blue-600",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-600",
  violet: "border-violet-200 bg-violet-50 text-violet-600",
  amber: "border-amber-200 bg-amber-50 text-amber-600",
};

export default function StatCard({ icon: Icon, heading, stat, tone }: StatCardProps) {
  return (
    <article className={`flex min-h-28 flex-col items-center justify-center rounded-2xl border p-4 text-center shadow-sm ${tones[tone]}`}>
      <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-current/10">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="text-xs font-medium text-slate-600">{heading}</p>
      <h2 className="mt-0.5 text-xl font-bold tabular-nums text-slate-900">{stat}</h2>
    </article>
  );
}
