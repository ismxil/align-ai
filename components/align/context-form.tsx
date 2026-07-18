import { PRODUCT_TYPE_OPTIONS } from "@/lib/types";
import type { ProductContext } from "@/lib/schemas";

export type ContextFormErrors = Partial<Record<keyof ProductContext, string>>;

export function ContextForm({
  context,
  errors,
  onChange,
}: {
  context: ProductContext;
  errors: ContextFormErrors;
  onChange: (patch: Partial<ProductContext>) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <Field
        id="featureName"
        label="Feature name"
        error={errors.featureName}
        required
      >
        <input
          id="featureName"
          type="text"
          value={context.featureName}
          onChange={(e) => onChange({ featureName: e.target.value })}
          placeholder="Faster checkout"
          className={inputClassName(Boolean(errors.featureName))}
          aria-invalid={Boolean(errors.featureName)}
        />
      </Field>

      <Field id="productType" label="Product type" error={errors.productType} required>
        <select
          id="productType"
          value={context.productType}
          onChange={(e) => onChange({ productType: e.target.value })}
          className={inputClassName(Boolean(errors.productType))}
          aria-invalid={Boolean(errors.productType)}
        >
          <option value="" disabled>
            Select a product type
          </option>
          {PRODUCT_TYPE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="userProblem"
        label="User problem"
        helper="What is making the current experience difficult for the user?"
        error={errors.userProblem}
        required
      >
        <textarea
          id="userProblem"
          value={context.userProblem}
          onChange={(e) => onChange({ userProblem: e.target.value })}
          rows={3}
          className={inputClassName(Boolean(errors.userProblem))}
          aria-invalid={Boolean(errors.userProblem)}
        />
      </Field>

      <Field
        id="productObjective"
        label="Product objective"
        helper="What should this experience help the business or user achieve?"
        error={errors.productObjective}
        required
      >
        <textarea
          id="productObjective"
          value={context.productObjective}
          onChange={(e) => onChange({ productObjective: e.target.value })}
          rows={3}
          className={inputClassName(Boolean(errors.productObjective))}
          aria-invalid={Boolean(errors.productObjective)}
        />
      </Field>

      <Field
        id="additionalContext"
        label="Additional context"
        helper="Add constraints, intended behaviour, customer information, or anything the design alone cannot explain."
      >
        <textarea
          id="additionalContext"
          value={context.additionalContext ?? ""}
          onChange={(e) => onChange({ additionalContext: e.target.value })}
          rows={3}
          className={inputClassName(false)}
        />
      </Field>
    </div>
  );
}

function inputClassName(hasError: boolean): string {
  return `w-full rounded-md border bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus-visible:outline-2 focus-visible:outline-accent ${
    hasError ? "border-confirm" : "border-border-strong"
  }`;
}

function Field({
  id,
  label,
  helper,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  helper?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-confirm"> *</span>}
      </label>
      {helper && <p className="text-xs text-ink-muted">{helper}</p>}
      {children}
      {error && (
        <p role="alert" className="text-xs text-confirm">
          {error}
        </p>
      )}
    </div>
  );
}
