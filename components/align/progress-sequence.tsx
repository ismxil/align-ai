import { Check, Loader2 } from "lucide-react";

export function ProgressSequence({
  steps,
  activeIndex,
}: {
  steps: string[];
  activeIndex: number;
}) {
  return (
    <ol aria-live="polite" role="list" className="flex flex-col gap-3">
      {steps.map((step, index) => {
        const isDone = index < activeIndex;
        const isActive = index === activeIndex;
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                isDone
                  ? "border-observed bg-observed-bg text-observed"
                  : isActive
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border text-ink-muted"
              }`}
              aria-hidden="true"
            >
              {isDone ? (
                <Check className="h-3.5 w-3.5" />
              ) : isActive ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                index + 1
              )}
            </span>
            <span className={`text-sm ${isActive ? "font-medium text-ink" : "text-ink-muted"}`}>
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
