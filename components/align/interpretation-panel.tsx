"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2, Check, X } from "lucide-react";
import { EvidenceBadge } from "@/components/align/evidence-badge";
import type { DesignInterpretation, Insight } from "@/lib/schemas";

type Patch = Partial<DesignInterpretation>;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border py-5 first:pt-0 last:border-0">
      <h3 className="mb-2 text-sm font-semibold text-ink">{title}</h3>
      {children}
    </div>
  );
}

function InsightRow({ insight }: { insight: Insight }) {
  return (
    <li className="flex items-start gap-2 text-sm text-ink">
      <EvidenceBadge evidenceType={insight.evidenceType} />
      <span>{insight.statement}</span>
    </li>
  );
}

function EditableInsight({
  insight,
  onSave,
}: {
  insight: Insight;
  onSave: (statement: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(insight.statement);

  if (!editing) {
    return (
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2 text-sm text-ink">
          <EvidenceBadge evidenceType={insight.evidenceType} />
          <span>{insight.statement}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setDraft(insight.statement);
            setEditing(true);
          }}
          className="shrink-0 rounded p-1 text-ink-muted hover:bg-surface hover:text-ink"
          aria-label="Edit"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2">
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={2}
        className="w-full rounded-md border border-border-strong bg-paper px-2 py-1.5 text-sm text-ink"
        autoFocus
      />
      <div className="flex shrink-0 flex-col gap-1">
        <button
          type="button"
          onClick={() => {
            onSave(draft);
            setEditing(false);
          }}
          className="rounded p-1 text-observed hover:bg-observed-bg"
          aria-label="Save"
        >
          <Check className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setEditing(false)}
          className="rounded p-1 text-ink-muted hover:bg-surface"
          aria-label="Cancel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function EditableInsightList({
  items,
  onChange,
}: {
  items: Insight[];
  onChange: (items: Insight[]) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {items.length === 0 && <p className="text-sm text-ink-muted">None recorded.</p>}
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-2">
          <div className="flex-1">
            <EditableInsight
              insight={item}
              onSave={(statement) => {
                const next = [...items];
                next[index] = { ...item, statement };
                onChange(next);
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
            className="shrink-0 rounded p-1 text-ink-muted hover:bg-confirm-bg hover:text-confirm"
            aria-label="Remove"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, { statement: "", evidenceType: "requires_confirmation" }])}
        className="inline-flex w-fit items-center gap-1 text-xs font-medium text-accent hover:underline"
      >
        <Plus className="h-3.5 w-3.5" />
        Add
      </button>
    </div>
  );
}

function EditableStringList({
  items,
  onChange,
}: {
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {items.length === 0 && <p className="text-sm text-ink-muted">None recorded.</p>}
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="text"
            value={item}
            onChange={(e) => {
              const next = [...items];
              next[index] = e.target.value;
              onChange(next);
            }}
            className="w-full rounded-md border border-border-strong bg-paper px-2 py-1.5 text-sm text-ink"
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
            className="shrink-0 rounded p-1 text-ink-muted hover:bg-confirm-bg hover:text-confirm"
            aria-label="Remove question"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, ""])}
        className="inline-flex w-fit items-center gap-1 text-xs font-medium text-accent hover:underline"
      >
        <Plus className="h-3.5 w-3.5" />
        Add open question
      </button>
    </div>
  );
}

export function InterpretationPanel({
  interpretation,
  onUpdate,
}: {
  interpretation: DesignInterpretation;
  onUpdate: (patch: Patch) => void;
}) {
  return (
    <div className="flex flex-col">
      <Section title="Screen type">
        <EditableInsight
          insight={interpretation.screenType}
          onSave={(statement) => onUpdate({ screenType: { ...interpretation.screenType, statement } })}
        />
      </Section>

      <Section title="Primary user goal">
        <EditableInsight
          insight={interpretation.primaryUserGoal}
          onSave={(statement) =>
            onUpdate({ primaryUserGoal: { ...interpretation.primaryUserGoal, statement } })
          }
        />
      </Section>

      <Section title="Primary action">
        <EditableInsight
          insight={interpretation.primaryAction}
          onSave={(statement) =>
            onUpdate({ primaryAction: { ...interpretation.primaryAction, statement } })
          }
        />
      </Section>

      <Section title="Secondary actions">
        <ul className="flex flex-col gap-2">
          {interpretation.secondaryActions.map((insight, i) => (
            <InsightRow key={i} insight={insight} />
          ))}
        </ul>
      </Section>

      <Section title="Visible components">
        <ul className="flex flex-col gap-2">
          {interpretation.visibleComponents.map((component, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink">
              <EvidenceBadge evidenceType={component.evidenceType} />
              <span>
                <span className="font-medium">{component.name}</span> — {component.purpose}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Information hierarchy">
        <ul className="flex flex-col gap-2">
          {interpretation.informationHierarchy.map((insight, i) => (
            <InsightRow key={i} insight={insight} />
          ))}
        </ul>
      </Section>

      <Section title="Potential states">
        <ul className="flex flex-col gap-2">
          {interpretation.potentialStates.map((insight, i) => (
            <InsightRow key={i} insight={insight} />
          ))}
        </ul>
      </Section>

      <Section title="Accessibility observations">
        <ul className="flex flex-col gap-2">
          {interpretation.accessibilityObservations.map((insight, i) => (
            <InsightRow key={i} insight={insight} />
          ))}
        </ul>
      </Section>

      <Section title="Assumptions">
        <EditableInsightList
          items={interpretation.assumptions}
          onChange={(assumptions) => onUpdate({ assumptions })}
        />
      </Section>

      <Section title="Open questions">
        <EditableStringList
          items={interpretation.openQuestions}
          onChange={(openQuestions) => onUpdate({ openQuestions })}
        />
      </Section>
    </div>
  );
}
