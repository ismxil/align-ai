import { FlaskConical } from "lucide-react";

export function DemoBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-surface px-2 py-0.5 text-xs text-ink-muted">
      <FlaskConical className="h-3 w-3" aria-hidden="true" />
      Demo data
    </span>
  );
}
