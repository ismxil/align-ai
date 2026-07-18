"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { RotateCcw, HelpCircle } from "lucide-react";
import { AppHeader } from "@/components/align/app-header";
import { PackTabs, type PackTab } from "@/components/align/pack-tabs";
import { ExportMenu } from "@/components/align/export-menu";
import { CopyButton } from "@/components/align/copy-button";
import { RefineMenu } from "@/components/align/refine-menu";
import { DemoBadge } from "@/components/align/demo-badge";
import { OverviewOutputView } from "@/components/align/outputs/overview-output";
import { ProductOutputView } from "@/components/align/outputs/product-output";
import { EngineeringOutputView } from "@/components/align/outputs/engineering-output";
import { MarketingOutputView } from "@/components/align/outputs/marketing-output";
import { QaOutputView, formatQaSection } from "@/components/align/outputs/qa-output";
import { useProject } from "@/lib/project-context";
import { useToast } from "@/components/align/toast";
import { refineSection } from "@/lib/api-client";
import {
  engineeringSection,
  exportAlignmentPackToMarkdown,
  exportFileName,
  marketingSection,
  overviewSection,
  productSection,
} from "@/lib/export-markdown";
import { ROLE_LABELS } from "@/lib/types";
import type { RefineInstruction, Role } from "@/lib/schemas";

export default function PackPage() {
  const { project, dispatch, isHydrated } = useProject();
  const router = useRouter();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [busyRole, setBusyRole] = useState<Role | null>(null);

  useEffect(() => {
    if (isHydrated && !project.alignmentPack) {
      router.replace(project.interpretation ? "/review" : "/new");
    }
  }, [isHydrated, project.alignmentPack, project.interpretation, router]);

  const tabs: PackTab[] = useMemo(() => {
    const roleTabs = project.selectedRoles.map((role) => ({ id: role, label: ROLE_LABELS[role] }));
    return [{ id: "overview", label: "Overview" }, ...roleTabs];
  }, [project.selectedRoles]);

  if (!project.alignmentPack || !project.interpretation) {
    return null;
  }

  const pack = project.alignmentPack;

  async function handleRefine(role: Role, instruction: RefineInstruction) {
    const currentOutput = (pack as Record<string, unknown>)[role];
    if (!project.interpretation || currentOutput === undefined) return;
    setBusyRole(role);
    try {
      const { output, isDemoData } = await refineSection({
        context: project.context,
        interpretation: project.interpretation,
        role,
        currentOutput,
        instruction,
      });
      dispatch({ type: "UPDATE_ROLE_OUTPUT", role, output });
      showToast(instruction === "regenerate" ? "Regenerated" : "Updated", "success");
      if (isDemoData && !project.isDemoData) {
        showToast("Using demo output for this section", "info");
      }
    } catch {
      showToast("Unable to generate", "error");
    } finally {
      setBusyRole(null);
    }
  }

  function handleNewAnalysis() {
    dispatch({ type: "RESET" });
    router.push("/new");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader>
        <button
          type="button"
          onClick={handleNewAnalysis}
          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-sm font-medium text-ink hover:bg-surface"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          New analysis
        </button>
        <ExportMenu
          getMarkdown={() =>
            exportAlignmentPackToMarkdown(
              project.context,
              project.interpretation!,
              pack,
              project.selectedRoles
            )
          }
          fileName={exportFileName(project.context.featureName)}
        />
      </AppHeader>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <div className="mb-6 flex flex-wrap items-center gap-4">
          {project.imageDataUrl && (
            <Image
              src={project.imageDataUrl}
              alt=""
              width={64}
              height={64}
              unoptimized
              className="h-16 w-16 shrink-0 rounded-md border border-border object-cover"
            />
          )}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-ink">
                {project.context.featureName}
              </h1>
              {project.isDemoData && <DemoBadge />}
            </div>
            <p className="text-sm text-ink-muted">{project.context.productType}</p>
          </div>
        </div>

        <div className="mb-8 grid gap-4 rounded-lg border border-border bg-surface p-5 sm:grid-cols-2 lg:grid-cols-3">
          <SummaryItem label="Feature summary" value={pack.overview.featureSummary} />
          <SummaryItem label="User problem" value={pack.overview.userProblem} />
          <SummaryItem label="User goal" value={pack.overview.userGoal} />
          <SummaryItem label="Product objective" value={pack.overview.productObjective} />
          <SummaryItem label="Primary action" value={pack.overview.primaryAction} />
          <SummaryItem
            label="Open questions"
            value={
              <span className="inline-flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {pack.overview.openQuestions.length}
              </span>
            }
          />
        </div>

        <PackTabs tabs={tabs} activeId={activeTab} onChange={setActiveTab} />

        <div className="py-6">
          {activeTab === "overview" && (
            <TabPanel id="overview">
              <div className="mb-4 flex justify-end">
                <CopyButton getText={() => overviewSection(pack)} label="Copy full output" />
              </div>
              <OverviewOutputView overview={pack.overview} />
            </TabPanel>
          )}

          {activeTab === "product" && pack.product && (
            <TabPanel id="product">
              <RoleToolbar
                onCopy={() => productSection(pack.product!)}
                onRefine={(instruction) => void handleRefine("product", instruction)}
                isBusy={busyRole === "product"}
              />
              <ProductOutputView product={pack.product} />
            </TabPanel>
          )}

          {activeTab === "engineering" && pack.engineering && (
            <TabPanel id="engineering">
              <RoleToolbar
                onCopy={() => engineeringSection(pack.engineering!)}
                onRefine={(instruction) => void handleRefine("engineering", instruction)}
                isBusy={busyRole === "engineering"}
              />
              <EngineeringOutputView engineering={pack.engineering} />
            </TabPanel>
          )}

          {activeTab === "marketing" && pack.marketing && (
            <TabPanel id="marketing">
              <RoleToolbar
                onCopy={() => marketingSection(pack.marketing!)}
                onRefine={(instruction) => void handleRefine("marketing", instruction)}
                isBusy={busyRole === "marketing"}
              />
              <MarketingOutputView marketing={pack.marketing} />
            </TabPanel>
          )}

          {activeTab === "qa" && pack.qa && (
            <TabPanel id="qa">
              <RoleToolbar
                onCopy={() => formatQaSection(pack.qa!)}
                onRefine={(instruction) => void handleRefine("qa", instruction)}
                isBusy={busyRole === "qa"}
              />
              <QaOutputView qa={pack.qa} />
            </TabPanel>
          )}
        </div>
      </main>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">{label}</p>
      <p className="mt-1 text-sm text-ink">{value}</p>
    </div>
  );
}

function TabPanel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div role="tabpanel" id={`tabpanel-${id}`} aria-labelledby={`tab-${id}`} tabIndex={0}>
      {children}
    </div>
  );
}

function RoleToolbar({
  onCopy,
  onRefine,
  isBusy,
}: {
  onCopy: () => string;
  onRefine: (instruction: RefineInstruction) => void;
  isBusy: boolean;
}) {
  return (
    <div className="mb-4 flex justify-end gap-2">
      <CopyButton getText={onCopy} label="Copy full output" />
      <RefineMenu onSelect={onRefine} isBusy={isBusy} />
    </div>
  );
}
