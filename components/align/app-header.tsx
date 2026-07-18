import Link from "next/link";
import type { ReactNode } from "react";

export function AppHeader({
  children,
  showHomeLink = true,
}: {
  children?: ReactNode;
  showHomeLink?: boolean;
}) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        {showHomeLink ? (
          <Link href="/" className="text-base font-semibold tracking-tight text-ink">
            Align <span className="text-accent">AI</span>
          </Link>
        ) : (
          <span className="text-base font-semibold tracking-tight text-ink">
            Align <span className="text-accent">AI</span>
          </span>
        )}
        <div className="flex items-center gap-4">{children}</div>
      </div>
    </header>
  );
}
