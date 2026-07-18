import { ArrowRight, Image as ImageIcon, Layers, Boxes, Code2, Megaphone, ClipboardCheck } from "lucide-react";

function VisualCard({
  icon: Icon,
  label,
  sublabel,
  accent = false,
}: {
  icon: typeof ImageIcon;
  label: string;
  sublabel: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex w-full flex-col gap-2 rounded-lg border px-4 py-3 ${
        accent ? "border-accent/30 bg-accent-soft" : "border-border bg-surface"
      }`}
    >
      <div className="flex items-center gap-2">
        <Icon className={`h-4 w-4 ${accent ? "text-accent" : "text-ink-muted"}`} aria-hidden="true" />
        <span className="text-sm font-medium text-ink">{label}</span>
      </div>
      <p className="text-xs text-ink-muted">{sublabel}</p>
    </div>
  );
}

export function TransformationVisual() {
  const outputs = [
    { icon: Boxes, label: "Product", sublabel: "Requirements & acceptance criteria" },
    { icon: Code2, label: "Engineering", sublabel: "Components, states & data needs" },
    { icon: Megaphone, label: "Marketing", sublabel: "Positioning & customer copy" },
    { icon: ClipboardCheck, label: "QA", sublabel: "Test cases by category" },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-surface p-4 sm:p-6">
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <div className="w-full sm:w-48">
          <VisualCard icon={ImageIcon} label="Design" sublabel="Uploaded product screenshot" />
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-ink-muted sm:rotate-0" aria-hidden="true" />
        <div className="w-full sm:w-56">
          <VisualCard
            icon={Layers}
            label="Shared interpretation"
            sublabel="Reviewed and approved by you"
            accent
          />
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-ink-muted sm:rotate-0" aria-hidden="true" />
        <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:flex-1">
          {outputs.map((output) => (
            <VisualCard key={output.label} {...output} />
          ))}
        </div>
      </div>
    </div>
  );
}
