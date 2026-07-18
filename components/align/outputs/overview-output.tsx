import { Lightbulb, HelpCircle, Target } from "lucide-react";
import { OutputSection, BulletList } from "@/components/align/output-section";
import { EvidenceBadge } from "@/components/align/evidence-badge";
import type { OverviewOutput } from "@/lib/schemas";

export function OverviewOutputView({ overview }: { overview: OverviewOutput }) {
  return (
    <div className="flex flex-col gap-4">
      <OutputSection title="Feature summary" icon={Target}>
        <p>{overview.featureSummary}</p>
      </OutputSection>

      <div className="grid gap-4 sm:grid-cols-2">
        <OutputSection title="User problem">
          <p>{overview.userProblem}</p>
        </OutputSection>
        <OutputSection title="User goal">
          <p>{overview.userGoal}</p>
        </OutputSection>
        <OutputSection title="Product objective">
          <p>{overview.productObjective}</p>
        </OutputSection>
        <OutputSection title="Primary action">
          <p>{overview.primaryAction}</p>
        </OutputSection>
      </div>

      <OutputSection title="Design rationale" icon={Lightbulb}>
        <ul className="flex flex-col gap-2">
          {overview.designRationale.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <EvidenceBadge evidenceType={item.evidenceType} />
              <span>{item.statement}</span>
            </li>
          ))}
        </ul>
      </OutputSection>

      <OutputSection title="Important assumptions">
        <ul className="flex flex-col gap-2">
          {overview.importantAssumptions.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <EvidenceBadge evidenceType={item.evidenceType} />
              <span>{item.statement}</span>
            </li>
          ))}
        </ul>
      </OutputSection>

      <OutputSection title="Open questions" icon={HelpCircle}>
        <BulletList items={overview.openQuestions} />
      </OutputSection>
    </div>
  );
}
