import { LoaderCircle } from "lucide-react";

export default function LoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <LoaderCircle
          className="h-5 w-5 motion-safe:animate-spin text-brand"
          aria-hidden="true"
        />
        <span className="text-sm font-medium">Loading countries...</span>
      </div>
    </div>
  );
}
