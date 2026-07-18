import { Eye, Lightbulb, CircleHelp } from "lucide-react";
import type { EvidenceType } from "@/lib/schemas";

const CONFIG: Record<EvidenceType, { label: string; icon: typeof Eye; className: string }> = {
  observed: {
    label: "Observed",
    icon: Eye,
    className: "text-observed bg-observed-bg border-observed/25",
  },
  inferred: {
    label: "Inferred",
    icon: Lightbulb,
    className: "text-inferred bg-inferred-bg border-inferred/25",
  },
  requires_confirmation: {
    label: "Requires confirmation",
    icon: CircleHelp,
    className: "text-confirm bg-confirm-bg border-confirm/25",
  },
};

export function EvidenceBadge({ evidenceType }: { evidenceType: EvidenceType }) {
  const { label, icon: Icon, className } = CONFIG[evidenceType];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${className}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {label}
    </span>
  );
}
