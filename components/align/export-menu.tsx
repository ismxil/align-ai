"use client";

import { Download } from "lucide-react";
import { useToast } from "@/components/align/toast";

export function ExportMenu({
  getMarkdown,
  fileName,
}: {
  getMarkdown: () => string;
  fileName: string;
}) {
  const { showToast } = useToast();

  function handleExport() {
    try {
      const blob = new Blob([getMarkdown()], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      showToast("Exported", "success");
    } catch {
      showToast("Unable to export", "error");
    }
  }

  return (
    <button
      type="button"
      onClick={handleExport}
      className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-sm font-medium text-ink hover:bg-surface"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Export
    </button>
  );
}
