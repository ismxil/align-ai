import type {
  AlignmentPack,
  DesignInterpretation,
  EngineeringOutput,
  Insight,
  MarketingOutput,
  ProductContext,
  ProductOutput,
  QaOutput,
} from "@/lib/schemas";
import type { Role } from "@/lib/types";

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "feature"
  );
}

export function exportFileName(featureName: string): string {
  return `align-ai-${slugify(featureName)}-alignment-pack.md`;
}

function evidenceTag(evidenceType: Insight["evidenceType"]): string {
  switch (evidenceType) {
    case "observed":
      return "[Observed]";
    case "inferred":
      return "[Inferred]";
    case "requires_confirmation":
      return "[Requires confirmation]";
  }
}

function insightLines(insights: Insight[]): string {
  if (insights.length === 0) return "_None recorded._";
  return insights.map((i) => `- ${evidenceTag(i.evidenceType)} ${i.statement}`).join("\n");
}

function bulletLines(items: string[]): string {
  if (items.length === 0) return "_None recorded._";
  return items.map((i) => `- ${i}`).join("\n");
}

function contextSection(context: ProductContext): string {
  return [
    "## Feature context",
    "",
    `- **Feature name:** ${context.featureName}`,
    `- **Product type:** ${context.productType}`,
    `- **User problem:** ${context.userProblem}`,
    `- **Product objective:** ${context.productObjective}`,
    context.additionalContext ? `- **Additional context:** ${context.additionalContext}` : undefined,
  ]
    .filter(Boolean)
    .join("\n");
}

function interpretationSection(interpretation: DesignInterpretation): string {
  return [
    "## Approved design interpretation",
    "",
    `**Screen type:** ${evidenceTag(interpretation.screenType.evidenceType)} ${interpretation.screenType.statement}`,
    "",
    `**Primary user goal:** ${evidenceTag(interpretation.primaryUserGoal.evidenceType)} ${interpretation.primaryUserGoal.statement}`,
    "",
    `**Primary action:** ${evidenceTag(interpretation.primaryAction.evidenceType)} ${interpretation.primaryAction.statement}`,
    "",
    "### Secondary actions",
    insightLines(interpretation.secondaryActions),
    "",
    "### Visible components",
    interpretation.visibleComponents.length === 0
      ? "_None recorded._"
      : interpretation.visibleComponents
          .map((c) => `- ${evidenceTag(c.evidenceType)} **${c.name}** — ${c.purpose}`)
          .join("\n"),
    "",
    "### Information hierarchy",
    insightLines(interpretation.informationHierarchy),
    "",
    "### Potential states",
    insightLines(interpretation.potentialStates),
    "",
    "### Accessibility observations",
    insightLines(interpretation.accessibilityObservations),
    "",
    "### Assumptions",
    insightLines(interpretation.assumptions),
    "",
    "### Open questions",
    bulletLines(interpretation.openQuestions),
  ].join("\n");
}

export function overviewSection(pack: AlignmentPack): string {
  const o = pack.overview;
  return [
    "## Overview",
    "",
    `**Feature summary:** ${o.featureSummary}`,
    "",
    `**User problem:** ${o.userProblem}`,
    "",
    `**User goal:** ${o.userGoal}`,
    "",
    `**Product objective:** ${o.productObjective}`,
    "",
    `**Primary action:** ${o.primaryAction}`,
    "",
    "### Design rationale",
    insightLines(o.designRationale),
    "",
    "### Important assumptions",
    insightLines(o.importantAssumptions),
    "",
    "### Open questions",
    bulletLines(o.openQuestions),
  ].join("\n");
}

export function productSection(product: ProductOutput): string {
  return [
    "## Product",
    "",
    `**Problem statement:** ${product.problemStatement}`,
    "",
    `**Feature objective:** ${product.featureObjective}`,
    "",
    `**User story:** ${product.userStory}`,
    "",
    "### Functional requirements",
    bulletLines(product.functionalRequirements),
    "",
    "### Non-functional requirements",
    bulletLines(product.nonFunctionalRequirements),
    "",
    "### Acceptance criteria",
    bulletLines(product.acceptanceCriteria),
    "",
    "### Risks",
    bulletLines(product.risks),
    "",
    "### Dependencies",
    bulletLines(product.dependencies),
    "",
    "### Suggested success metrics",
    product.suggestedSuccessMetrics.length === 0
      ? "_None recorded._"
      : product.suggestedSuccessMetrics
          .map((m) => `- **${m.name}** (${m.type}) — ${m.rationale}`)
          .join("\n"),
  ].join("\n");
}

export function engineeringSection(engineering: EngineeringOutput): string {
  return [
    "## Engineering",
    "",
    `**Implementation summary:** ${engineering.implementationSummary}`,
    "",
    "### Interface components",
    engineering.interfaceComponents.length === 0
      ? "_None recorded._"
      : engineering.interfaceComponents
          .map((c) => `- ${evidenceTag(c.evidenceType)} **${c.name}** — ${c.purpose}. ${c.behaviour}`)
          .join("\n"),
    "",
    "### Interaction behaviour",
    bulletLines(engineering.interactionBehaviour),
    "",
    "### Required interface states",
    bulletLines(engineering.requiredInterfaceStates),
    "",
    "### Validation rules",
    bulletLines(engineering.validationRules),
    "",
    "### Responsive considerations",
    bulletLines(engineering.responsiveConsiderations),
    "",
    "### Data requirements",
    bulletLines(engineering.dataRequirements),
    "",
    "### Potential dependencies",
    bulletLines(engineering.potentialDependencies),
    "",
    "### Accessibility implementation notes",
    bulletLines(engineering.accessibilityImplementationNotes),
    "",
    "### Engineering questions",
    bulletLines(engineering.engineeringQuestions),
  ].join("\n");
}

export function marketingSection(marketing: MarketingOutput): string {
  return [
    "## Marketing",
    "",
    `**Customer-facing description:** ${marketing.customerFacingDescription}`,
    "",
    `**Primary value proposition:** ${marketing.primaryValueProposition}`,
    "",
    "### Customer benefits",
    bulletLines(marketing.customerBenefits),
    "",
    `**Positioning statement:** ${marketing.positioningStatement}`,
    "",
    `**Announcement headline:** ${marketing.announcementHeadline}`,
    "",
    `**Short product announcement:** ${marketing.shortAnnouncement}`,
    "",
    `**In-app announcement:** ${marketing.inAppAnnouncement}`,
    "",
    `**Social copy:** ${marketing.socialCopy}`,
    "",
    `**Email introduction:** ${marketing.emailIntroduction}`,
    "",
    "### Claims requiring validation",
    marketing.claimsRequiringValidation.length === 0
      ? "_None recorded._"
      : marketing.claimsRequiringValidation.map((c) => `- **${c.claim}** — ${c.reason}`).join("\n"),
  ].join("\n");
}

export function qaSection(qa: QaOutput): string {
  return [
    "## QA",
    "",
    `**Primary test objective:** ${qa.primaryTestObjective}`,
    "",
    "### Test cases",
    qa.testCases.length === 0
      ? "_None recorded._"
      : qa.testCases
          .map((tc, i) =>
            [
              `${i + 1}. **[${tc.category}]** ${tc.scenario} ${evidenceTag(tc.evidenceType)}`,
              tc.preconditions ? `   - Preconditions: ${tc.preconditions}` : undefined,
              `   - Action: ${tc.action}`,
              `   - Expected result: ${tc.expectedResult}`,
            ]
              .filter(Boolean)
              .join("\n")
          )
          .join("\n"),
  ].join("\n");
}

export function exportAlignmentPackToMarkdown(
  context: ProductContext,
  interpretation: DesignInterpretation,
  pack: AlignmentPack,
  selectedRoles: Role[]
): string {
  const sections: string[] = [
    `# Align AI — ${context.featureName}`,
    "",
    "_One design. One shared understanding._",
    "",
    contextSection(context),
    "",
    interpretationSection(interpretation),
    "",
    overviewSection(pack),
  ];

  const roleOrder: Role[] = ["product", "engineering", "marketing", "qa"];
  for (const role of roleOrder) {
    if (!selectedRoles.includes(role)) continue;
    sections.push("");
    if (role === "product" && pack.product) sections.push(productSection(pack.product));
    if (role === "engineering" && pack.engineering) sections.push(engineeringSection(pack.engineering));
    if (role === "marketing" && pack.marketing) sections.push(marketingSection(pack.marketing));
    if (role === "qa" && pack.qa) sections.push(qaSection(pack.qa));
  }

  sections.push("", `_Generated by Align AI._`);

  return sections.join("\n") + "\n";
}
