"use client";

import { useEffect, useRef, useState } from "react";
import { Wand2, ChevronDown, Loader2 } from "lucide-react";
import type { RefineInstruction } from "@/lib/schemas";

const OPTIONS: { instruction: RefineInstruction; label: string }[] = [
  { instruction: "regenerate", label: "Regenerate" },
  { instruction: "shorten", label: "Shorten" },
  { instruction: "expand", label: "Add detail" },
];

export function RefineMenu({
  onSelect,
  isBusy,
}: {
  onSelect: (instruction: RefineInstruction) => void;
  isBusy: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={isBusy}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-sm font-medium text-ink hover:bg-surface disabled:opacity-50"
      >
        {isBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Wand2 className="h-4 w-4" aria-hidden="true" />}
        Refine
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-10 mt-1 w-40 rounded-md border border-border bg-surface py-1 shadow-sm"
        >
          {OPTIONS.map((option) => (
            <button
              key={option.instruction}
              role="menuitem"
              type="button"
              onClick={() => {
                setOpen(false);
                onSelect(option.instruction);
              }}
              className="block w-full px-3 py-1.5 text-left text-sm text-ink hover:bg-paper"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
