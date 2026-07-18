import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function OutputSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-surface p-5">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
        {Icon && <Icon className="h-4 w-4 text-ink-muted" aria-hidden="true" />}
        {title}
      </h3>
      <div className="text-sm text-ink">{children}</div>
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  if (items.length === 0) {
    return <p className="text-ink-muted">None recorded.</p>;
  }
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2">
          <span className="text-ink-muted">–</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
