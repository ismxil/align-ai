import { OutputSection, BulletList } from "@/components/align/output-section";
import type { ProductOutput } from "@/lib/schemas";

export function ProductOutputView({ product }: { product: ProductOutput }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <OutputSection title="Problem statement">
          <p>{product.problemStatement}</p>
        </OutputSection>
        <OutputSection title="Feature objective">
          <p>{product.featureObjective}</p>
        </OutputSection>
      </div>

      <OutputSection title="User story">
        <p className="font-technical text-ink">{product.userStory}</p>
      </OutputSection>

      <div className="grid gap-4 sm:grid-cols-2">
        <OutputSection title="Functional requirements">
          <BulletList items={product.functionalRequirements} />
        </OutputSection>
        <OutputSection title="Non-functional requirements">
          <BulletList items={product.nonFunctionalRequirements} />
        </OutputSection>
      </div>

      <OutputSection title="Acceptance criteria">
        <BulletList items={product.acceptanceCriteria} />
      </OutputSection>

      <div className="grid gap-4 sm:grid-cols-2">
        <OutputSection title="Risks">
          <BulletList items={product.risks} />
        </OutputSection>
        <OutputSection title="Dependencies">
          <BulletList items={product.dependencies} />
        </OutputSection>
      </div>

      <OutputSection title="Suggested success metrics">
        {product.suggestedSuccessMetrics.length === 0 ? (
          <p className="text-ink-muted">None recorded.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {product.suggestedSuccessMetrics.map((metric, i) => (
              <li key={i} className="rounded-md border border-border bg-paper p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{metric.name}</span>
                  <span className="rounded-full border border-border-strong px-2 py-0.5 text-xs text-ink-muted">
                    {metric.type}
                  </span>
                </div>
                <p className="mt-1 text-ink-muted">{metric.rationale}</p>
              </li>
            ))}
          </ul>
        )}
      </OutputSection>
    </div>
  );
}
