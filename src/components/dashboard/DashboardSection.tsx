import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface DashboardSectionProps {
  icon: LucideIcon;
  heading: string;
  children: ReactNode;
  action?: ReactNode;
}

export default function DashboardSection({
  icon: Icon,
  heading,
  children,
  action,
}: DashboardSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Icon className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <h2 className="truncate text-base font-bold text-slate-800">{heading}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
