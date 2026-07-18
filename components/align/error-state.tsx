import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";

export function ErrorState({
  title = "Something went wrong",
  message,
  actions,
}: {
  title?: string;
  message: string;
  actions?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-lg border border-confirm/25 bg-confirm-bg p-5"
    >
      <div className="flex items-center gap-2 text-confirm">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        <h3 className="font-medium">{title}</h3>
      </div>
      <p className="text-sm text-ink">{message}</p>
      {actions && <div className="flex flex-wrap gap-3 pt-1">{actions}</div>}
    </div>
  );
}
