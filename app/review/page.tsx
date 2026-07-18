"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppHeader } from "@/components/align/app-header";
import { ScreenshotPanel } from "@/components/align/screenshot-panel";
import { InterpretationPanel } from "@/components/align/interpretation-panel";
import { ProgressSequence } from "@/components/align/progress-sequence";
import { ErrorState } from "@/components/align/error-state";
import { DemoBadge } from "@/components/align/demo-badge";
import { useProject } from "@/lib/project-context";
import { generatePack, continuePackWithDemoData } from "@/lib/api-client";

const ALL_GENERATING_STEPS: { role: string | null; label: string }[] = [
  { role: null, label: "Creating shared product context" },
  { role: "engineering", label: "Preparing engineering handoff" },
  { role: "marketing", label: "Translating customer value" },
  { role: "qa", label: "Building QA scenarios" },
  { role: null, label: "Finalising alignment pack" },
];

export default function ReviewPage() {
  const { project, dispatch, isHydrated } = useProject();
  const router = useRouter();
  const [phase, setPhase] = useState<"review" | "generating" | "error">("review");
  const [stepIndex, setStepIndex] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (isHydrated && !project.interpretation) {
      router.replace("/new");
    }
  }, [isHydrated, project.interpretation, router]);

  if (!project.interpretation) {
    return null;
  }

  const generatingSteps = ALL_GENERATING_STEPS.filter(
    (step) => step.role === null || project.selectedRoles.includes(step.role as never)
  ).map((step) => step.label);

  async function runGeneration() {
    if (!project.interpretation) return;
    setPhase("generating");
    setStepIndex(0);
    const timer = window.setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, generatingSteps.length - 1));
    }, 800);
    try {
      const { pack, isDemoData } = await generatePack({
        context: project.context,
        interpretation: project.interpretation,
        roles: project.selectedRoles,
      });
      dispatch({ type: "SET_ALIGNMENT_PACK", pack, isDemoData });
      router.push("/pack");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Generation failed.");
      setPhase("error");
    } finally {
      window.clearInterval(timer);
    }
  }

  async function handleContinueWithDemo() {
    if (!project.interpretation) return;
    setPhase("generating");
    setStepIndex(generatingSteps.length - 1);
    try {
      const { pack, isDemoData } = await continuePackWithDemoData(
        project.context,
        project.interpretation,
        project.selectedRoles
      );
      dispatch({ type: "SET_ALIGNMENT_PACK", pack, isDemoData });
      router.push("/pack");
    } catch {
      setErrorMessage("Could not prepare demo output. Please try again.");
      setPhase("error");
    }
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">Review the interpretation</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Confirm what Align AI understood before generating role-specific documentation.
            </p>
          </div>
          {project.isDemoData && <DemoBadge />}
        </div>

        {phase === "review" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="lg:sticky lg:top-6 lg:self-start">
              {project.imageDataUrl && <ScreenshotPanel imageDataUrl={project.imageDataUrl} />}
            </div>
            <div className="rounded-lg border border-border bg-surface px-5">
              <InterpretationPanel
                interpretation={project.interpretation}
                onUpdate={(patch) => dispatch({ type: "UPDATE_INTERPRETATION", interpretation: patch })}
              />
            </div>
          </div>
        )}

        {phase === "generating" && (
          <div className="mx-auto max-w-lg rounded-lg border border-border bg-surface p-6">
            <h2 className="mb-5 text-lg font-medium text-ink">Generating your alignment pack…</h2>
            <ProgressSequence steps={generatingSteps} activeIndex={stepIndex} />
          </div>
        )}

        {phase === "error" && (
          <div className="mx-auto max-w-lg">
            <ErrorState
              title="We couldn't generate the alignment pack"
              message={errorMessage}
              actions={
                <>
                  <button
                    type="button"
                    onClick={() => void runGeneration()}
                    className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink hover:bg-accent/90"
                  >
                    Try again
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleContinueWithDemo()}
                    className="rounded-md border border-border-strong px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
                  >
                    Continue with demo output
                  </button>
                </>
              }
            />
          </div>
        )}

        {phase === "review" && (
          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => router.push("/new")}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to context
            </button>
            <button
              type="button"
              onClick={() => void runGeneration()}
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink hover:bg-accent/90"
            >
              Confirm and generate
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
