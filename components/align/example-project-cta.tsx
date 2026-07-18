"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProject } from "@/lib/project-context";
import { loadExampleIntoProject } from "@/lib/example-project";
import { useToast } from "@/components/align/toast";

export function ExampleProjectCta({
  className,
  label = "View example",
}: {
  className?: string;
  label?: string;
}) {
  const { dispatch } = useProject();
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      await loadExampleIntoProject(dispatch);
      router.push("/new");
    } catch {
      showToast("Could not load the example project. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={className}
    >
      {loading ? "Loading example…" : label}
    </button>
  );
}
