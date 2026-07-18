import { OutputSection } from "@/components/align/output-section";
import { EvidenceBadge } from "@/components/align/evidence-badge";
import { CopyButton } from "@/components/align/copy-button";
import type { QaOutput, TestCase } from "@/lib/schemas";

function formatTestCase(tc: TestCase): string {
  return [
    `[${tc.category}] ${tc.scenario}`,
    tc.preconditions ? `Preconditions: ${tc.preconditions}` : undefined,
    `Action: ${tc.action}`,
    `Expected result: ${tc.expectedResult}`,
    `Evidence: ${tc.evidenceType}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function formatQaSection(qa: QaOutput): string {
  return [
    `Primary test objective: ${qa.primaryTestObjective}`,
    "",
    ...qa.testCases.map((tc, i) => `${i + 1}. ${formatTestCase(tc)}`),
  ].join("\n");
}

export function QaOutputView({ qa }: { qa: QaOutput }) {
  return (
    <div className="flex flex-col gap-4">
      <OutputSection title="Primary test objective">
        <div className="flex items-start justify-between gap-3">
          <p>{qa.primaryTestObjective}</p>
          <CopyButton getText={() => formatQaSection(qa)} label="Copy all test cases" />
        </div>
      </OutputSection>

      <OutputSection title="Test cases">
        {qa.testCases.length === 0 ? (
          <p className="text-ink-muted">None recorded.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {qa.testCases.map((tc, i) => (
              <li key={i} className="rounded-md border border-border bg-paper p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-border-strong px-2 py-0.5 font-technical text-xs text-ink-muted">
                    {tc.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <EvidenceBadge evidenceType={tc.evidenceType} />
                    <CopyButton getText={() => formatTestCase(tc)} label="Copy" />
                  </div>
                </div>
                <p className="mt-2 font-medium text-ink">{tc.scenario}</p>
                {tc.preconditions && (
                  <p className="mt-1 text-ink-muted">
                    <span className="font-medium text-ink">Preconditions:</span> {tc.preconditions}
                  </p>
                )}
                <p className="mt-1 text-ink-muted">
                  <span className="font-medium text-ink">Action:</span> {tc.action}
                </p>
                <p className="mt-1 text-ink-muted">
                  <span className="font-medium text-ink">Expected result:</span> {tc.expectedResult}
                </p>
              </li>
            ))}
          </ul>
        )}
      </OutputSection>
    </div>
  );
}
