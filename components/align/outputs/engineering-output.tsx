import { OutputSection, BulletList } from "@/components/align/output-section";
import { EvidenceBadge } from "@/components/align/evidence-badge";
import type { EngineeringOutput } from "@/lib/schemas";

export function EngineeringOutputView({ engineering }: { engineering: EngineeringOutput }) {
  return (
    <div className="flex flex-col gap-4">
      <OutputSection title="Implementation summary">
        <p>{engineering.implementationSummary}</p>
      </OutputSection>

      <OutputSection title="Interface components">
        {engineering.interfaceComponents.length === 0 ? (
          <p className="text-ink-muted">None recorded.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {engineering.interfaceComponents.map((component, i) => (
              <li key={i} className="rounded-md border border-border bg-paper p-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium">{component.name}</span>
                  <EvidenceBadge evidenceType={component.evidenceType} />
                </div>
                <p className="mt-1 text-ink-muted">{component.purpose}</p>
                <p className="mt-1 font-technical text-xs text-ink-muted">{component.behaviour}</p>
              </li>
            ))}
          </ul>
        )}
      </OutputSection>

      <OutputSection title="Interaction behaviour">
        <BulletList items={engineering.interactionBehaviour} />
      </OutputSection>

      <OutputSection title="Required interface states">
        <div className="flex flex-wrap gap-2">
          {engineering.requiredInterfaceStates.map((state) => (
            <span
              key={state}
              className="rounded-full border border-border-strong px-2.5 py-1 font-technical text-xs text-ink"
            >
              {state}
            </span>
          ))}
        </div>
      </OutputSection>

      <div className="grid gap-4 sm:grid-cols-2">
        <OutputSection title="Validation rules">
          <BulletList items={engineering.validationRules} />
        </OutputSection>
        <OutputSection title="Responsive considerations">
          <BulletList items={engineering.responsiveConsiderations} />
        </OutputSection>
        <OutputSection title="Data requirements">
          <BulletList items={engineering.dataRequirements} />
        </OutputSection>
        <OutputSection title="Potential dependencies">
          <BulletList items={engineering.potentialDependencies} />
        </OutputSection>
      </div>

      <OutputSection title="Accessibility implementation notes">
        <BulletList items={engineering.accessibilityImplementationNotes} />
      </OutputSection>

      <OutputSection title="Engineering questions">
        <BulletList items={engineering.engineeringQuestions} />
      </OutputSection>
    </div>
  );
}
