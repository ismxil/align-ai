import { z } from "zod";

export const evidenceTypeSchema = z.enum([
  "observed",
  "inferred",
  "requires_confirmation",
]);
export type EvidenceType = z.infer<typeof evidenceTypeSchema>;

export const insightSchema = z.object({
  statement: z.string(),
  evidenceType: evidenceTypeSchema,
});
export type Insight = z.infer<typeof insightSchema>;

export const roleSchema = z.enum(["product", "engineering", "marketing", "qa"]);
export type Role = z.infer<typeof roleSchema>;

export const productTypeSchema = z.enum([
  "Financial product",
  "E-commerce",
  "SaaS",
  "Marketplace",
  "Healthcare",
  "Travel",
  "Internal tool",
  "Other",
]);
export type ProductType = z.infer<typeof productTypeSchema>;

export const productContextSchema = z.object({
  featureName: z.string().min(1, "Feature name is required"),
  productType: z.string().min(1, "Product type is required"),
  userProblem: z.string().min(1, "User problem is required"),
  productObjective: z.string().min(1, "Product objective is required"),
  additionalContext: z.string().optional(),
});
export type ProductContext = z.infer<typeof productContextSchema>;

// ---------------------------------------------------------------------------
// Stage 1: design interpretation
// ---------------------------------------------------------------------------

export const visibleComponentSchema = z.object({
  name: z.string(),
  purpose: z.string(),
  evidenceType: evidenceTypeSchema,
});
export type VisibleComponent = z.infer<typeof visibleComponentSchema>;

export const designInterpretationSchema = z.object({
  screenType: insightSchema,
  primaryUserGoal: insightSchema,
  primaryAction: insightSchema,
  secondaryActions: z.array(insightSchema),
  visibleComponents: z.array(visibleComponentSchema),
  informationHierarchy: z.array(insightSchema),
  potentialStates: z.array(insightSchema),
  accessibilityObservations: z.array(insightSchema),
  assumptions: z.array(insightSchema),
  openQuestions: z.array(z.string()),
});
export type DesignInterpretation = z.infer<typeof designInterpretationSchema>;

// ---------------------------------------------------------------------------
// Stage 2: role outputs
// ---------------------------------------------------------------------------

export const overviewOutputSchema = z.object({
  featureSummary: z.string(),
  userProblem: z.string(),
  userGoal: z.string(),
  productObjective: z.string(),
  primaryAction: z.string(),
  designRationale: z.array(insightSchema),
  importantAssumptions: z.array(insightSchema),
  openQuestions: z.array(z.string()),
});
export type OverviewOutput = z.infer<typeof overviewOutputSchema>;

export const successMetricSchema = z.object({
  name: z.string(),
  type: z.enum([
    "Task completion",
    "Feature adoption",
    "Drop-off",
    "Error rate",
    "Support contacts",
    "Time to resolution",
    "Customer comprehension",
  ]),
  rationale: z.string(),
});
export type SuccessMetric = z.infer<typeof successMetricSchema>;

export const productOutputSchema = z.object({
  problemStatement: z.string(),
  featureObjective: z.string(),
  userStory: z.string(),
  functionalRequirements: z.array(z.string()),
  nonFunctionalRequirements: z.array(z.string()),
  acceptanceCriteria: z.array(z.string()),
  risks: z.array(z.string()),
  dependencies: z.array(z.string()),
  suggestedSuccessMetrics: z.array(successMetricSchema),
});
export type ProductOutput = z.infer<typeof productOutputSchema>;

export const interfaceComponentSchema = z.object({
  name: z.string(),
  purpose: z.string(),
  behaviour: z.string(),
  evidenceType: evidenceTypeSchema,
});
export type InterfaceComponent = z.infer<typeof interfaceComponentSchema>;

export const interfaceStateSchema = z.enum([
  "Default",
  "Hover",
  "Focus",
  "Loading",
  "Success",
  "Error",
  "Disabled",
  "Empty",
]);

export const engineeringOutputSchema = z.object({
  implementationSummary: z.string(),
  interfaceComponents: z.array(interfaceComponentSchema),
  interactionBehaviour: z.array(z.string()),
  requiredInterfaceStates: z.array(interfaceStateSchema),
  validationRules: z.array(z.string()),
  responsiveConsiderations: z.array(z.string()),
  dataRequirements: z.array(z.string()),
  potentialDependencies: z.array(z.string()),
  accessibilityImplementationNotes: z.array(z.string()),
  engineeringQuestions: z.array(z.string()),
});
export type EngineeringOutput = z.infer<typeof engineeringOutputSchema>;

export const claimRequiringValidationSchema = z.object({
  claim: z.string(),
  reason: z.string(),
});
export type ClaimRequiringValidation = z.infer<typeof claimRequiringValidationSchema>;

export const marketingOutputSchema = z.object({
  customerFacingDescription: z.string(),
  primaryValueProposition: z.string(),
  customerBenefits: z.array(z.string()),
  positioningStatement: z.string(),
  announcementHeadline: z.string(),
  shortAnnouncement: z.string(),
  inAppAnnouncement: z.string(),
  socialCopy: z.string(),
  emailIntroduction: z.string(),
  claimsRequiringValidation: z.array(claimRequiringValidationSchema),
});
export type MarketingOutput = z.infer<typeof marketingOutputSchema>;

export const testCaseCategorySchema = z.enum([
  "Happy path",
  "Interaction",
  "Validation",
  "Error handling",
  "Responsive behaviour",
  "Accessibility",
  "Content",
  "Edge cases",
]);

export const testCaseSchema = z.object({
  category: testCaseCategorySchema,
  scenario: z.string(),
  preconditions: z.string().optional(),
  action: z.string(),
  expectedResult: z.string(),
  evidenceType: evidenceTypeSchema,
});
export type TestCase = z.infer<typeof testCaseSchema>;

export const qaOutputSchema = z.object({
  primaryTestObjective: z.string(),
  testCases: z.array(testCaseSchema),
});
export type QaOutput = z.infer<typeof qaOutputSchema>;

export const alignmentPackSchema = z.object({
  overview: overviewOutputSchema,
  product: productOutputSchema.optional(),
  engineering: engineeringOutputSchema.optional(),
  marketing: marketingOutputSchema.optional(),
  qa: qaOutputSchema.optional(),
});
export type AlignmentPack = z.infer<typeof alignmentPackSchema>;

export const roleOutputSchemas = {
  product: productOutputSchema,
  engineering: engineeringOutputSchema,
  marketing: marketingOutputSchema,
  qa: qaOutputSchema,
} as const;

export type RoleOutputMap = {
  product: ProductOutput;
  engineering: EngineeringOutput;
  marketing: MarketingOutput;
  qa: QaOutput;
};

// ---------------------------------------------------------------------------
// API request schemas
// ---------------------------------------------------------------------------

export const generatePackRequestSchema = z.object({
  context: productContextSchema,
  interpretation: designInterpretationSchema,
  roles: z.array(roleSchema).min(1),
});
export type GeneratePackRequest = z.infer<typeof generatePackRequestSchema>;

export const refineInstructionSchema = z.enum(["regenerate", "shorten", "expand"]);
export type RefineInstruction = z.infer<typeof refineInstructionSchema>;

export const refineSectionRequestSchema = z.object({
  context: productContextSchema,
  interpretation: designInterpretationSchema,
  role: roleSchema,
  currentOutput: z.unknown(),
  instruction: refineInstructionSchema,
});
export type RefineSectionRequest = z.infer<typeof refineSectionRequestSchema>;
