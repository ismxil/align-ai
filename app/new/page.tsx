"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/align/app-header";
import { UploadDropzone } from "@/components/align/upload-dropzone";
import { ContextForm, type ContextFormErrors } from "@/components/align/context-form";
import { RoleSelector } from "@/components/align/role-selector";
import { ProgressSequence } from "@/components/align/progress-sequence";
import { ScreenshotPanel } from "@/components/align/screenshot-panel";
import { ErrorState } from "@/components/align/error-state";
import { useProject } from "@/lib/project-context";
import { productContextSchema } from "@/lib/schemas";
import { analyseDesign, continueAnalysisWithDemoData } from "@/lib/api-client";
import { loadExampleIntoProject } from "@/lib/example-project";
import { useToast } from "@/components/align/toast";

const ANALYSIS_STEPS = [
  "Reading the interface",
  "Identifying the user journey",
  "Separating evidence from assumptions",
  "Preparing the design interpretation",
];

export default function NewProjectPage() {
  const { project, dispatch } = useProject();
  const router = useRouter();
  const { showToast } = useToast();
  const [errors, setErrors] = useState<ContextFormErrors>({});
  const [phase, setPhase] = useState<"form" | "analysing" | "error">("form");
  const [errorMessage, setErrorMessage] = useState("");
  const [exampleLoading, setExampleLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const isValid = useMemo(() => {
    return (
      productContextSchema.safeParse(project.context).success && Boolean(project.imageDataUrl)
    );
  }, [project.context, project.imageDataUrl]);

  function validate(): boolean {
    const result = productContextSchema.safeParse(project.context);
    if (result.success) {
      setErrors({});
      return true;
    }
    const nextErrors: ContextFormErrors = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof ContextFormErrors;
      nextErrors[field] = issue.message;
    }
    setErrors(nextErrors);
    return false;
  }

  async function runAnalysis() {
    if (!project.imageDataUrl) return;
    setPhase("analysing");
    setStepIndex(0);
    const stepTimer = window.setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, ANALYSIS_STEPS.length - 1));
    }, 900);
    try {
      const { interpretation, isDemoData } = await analyseDesign({
        context: project.context,
        imageDataUrl: project.imageDataUrl,
        imageName: project.imageName ?? "design.png",
      });
      dispatch({ type: "SET_INTERPRETATION", interpretation, isDemoData });
      router.push("/review");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Analysis failed.");
      setPhase("error");
    } finally {
      window.clearInterval(stepTimer);
    }
  }

  async function handleContinueWithDemo() {
    setPhase("analysing");
    setStepIndex(ANALYSIS_STEPS.length - 1);
    try {
      const { interpretation, isDemoData } = await continueAnalysisWithDemoData(project.context);
      dispatch({ type: "SET_INTERPRETATION", interpretation, isDemoData });
      router.push("/review");
    } catch {
      setErrorMessage("Could not prepare demo output. Please try again.");
      setPhase("error");
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validate() || !project.imageDataUrl) return;
    void runAnalysis();
  }

  async function handleUseExample() {
    setExampleLoading(true);
    try {
      await loadExampleIntoProject(dispatch);
      showToast("Example project loaded", "success");
    } catch {
      showToast("Could not load the example project.", "error");
    } finally {
      setExampleLoading(false);
    }
  }

  if (phase === "analysing" || phase === "error") {
    return (
      <div className="flex min-h-full flex-1 flex-col">
        <AppHeader />
        <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-12">
          {project.imageDataUrl && (
            <ScreenshotPanel imageDataUrl={project.imageDataUrl} className="max-h-72" />
          )}
          {phase === "analysing" ? (
            <div className="rounded-lg border border-border bg-surface p-6">
              <h1 className="mb-5 text-lg font-medium text-ink">Analysing your design…</h1>
              <ProgressSequence steps={ANALYSIS_STEPS} activeIndex={stepIndex} />
            </div>
          ) : (
            <ErrorState
              title="We couldn't analyse this design"
              message={errorMessage}
              actions={
                <>
                  <button
                    type="button"
                    onClick={() => void runAnalysis()}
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
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">Upload and describe your design</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Add a screenshot and the context Align AI needs to understand it.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleUseExample()}
            disabled={exampleLoading}
            className="text-sm font-medium text-accent hover:underline"
          >
            {exampleLoading ? "Loading example…" : "Use example project"}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-2">
          <div>
            <UploadDropzone
              imageDataUrl={project.imageDataUrl}
              imageName={project.imageName}
              onChange={(dataUrl, name) =>
                dispatch({ type: "SET_IMAGE", imageDataUrl: dataUrl, imageName: name })
              }
              onRemove={() => dispatch({ type: "REMOVE_IMAGE" })}
            />
          </div>

          <div className="flex flex-col gap-8">
            <ContextForm
              context={project.context}
              errors={errors}
              onChange={(patch) => dispatch({ type: "SET_CONTEXT", context: patch })}
            />
            <RoleSelector
              selected={project.selectedRoles}
              onChange={(roles) => dispatch({ type: "SET_ROLES", roles })}
            />
            <div>
              <button
                type="submit"
                disabled={!isValid}
                className="w-full rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-ink hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                Analyse design
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
