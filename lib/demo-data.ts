import type {
  AlignmentPack,
  DesignInterpretation,
  EngineeringOutput,
  MarketingOutput,
  OverviewOutput,
  ProductContext,
  ProductOutput,
  QaOutput,
  Role,
} from "@/lib/schemas";

export const EXAMPLE_CONTEXT: ProductContext = {
  featureName: "Payment tracking",
  productType: "Financial product",
  userProblem:
    "Freelancers receiving international payments do not know where their payment is or when the money will arrive.",
  productObjective:
    "Help customers understand payment progress, expected settlement time, and any action required from them.",
  additionalContext:
    "The experience covers initiated, processing, delayed, completed, and failed payment states. Customers should be able to view payment details and contact support when a transfer is delayed.",
};

export function isExampleContext(context: ProductContext): boolean {
  return context.featureName.trim().toLowerCase() === "payment tracking";
}

function lowerFirst(statement: string): string {
  return statement.length === 0 ? statement : statement.charAt(0).toLowerCase() + statement.slice(1);
}

/** Lowercases and strips a trailing period so a statement can be embedded mid-sentence. */
function asClause(statement: string): string {
  return lowerFirst(statement).replace(/\.+$/, "");
}

// ---------------------------------------------------------------------------
// Stage 1 mocks
// ---------------------------------------------------------------------------

const EXAMPLE_INTERPRETATION: DesignInterpretation = {
  screenType: { statement: "Payment tracking detail", evidenceType: "observed" },
  primaryUserGoal: {
    statement: "Understand the current status of an incoming payment and when it should arrive.",
    evidenceType: "inferred",
  },
  primaryAction: { statement: "Review payment progress", evidenceType: "observed" },
  secondaryActions: [
    { statement: "View full payment details", evidenceType: "observed" },
    { statement: "Contact support about a delayed transfer", evidenceType: "observed" },
    { statement: "Copy or reference the payment reference number", evidenceType: "inferred" },
  ],
  visibleComponents: [
    { name: "Payment amount", purpose: "Shows the transfer value prominently", evidenceType: "observed" },
    { name: "Recipient", purpose: "Identifies who the payment is going to", evidenceType: "observed" },
    { name: "Status badge", purpose: "Communicates current payment state at a glance", evidenceType: "observed" },
    { name: "Progress timeline", purpose: "Breaks the transfer into stages so the customer can see what has happened and what's next", evidenceType: "observed" },
    { name: "Estimated arrival", purpose: "Sets an expectation for when funds will land", evidenceType: "observed" },
    { name: "Payment method", purpose: "Shows how the transfer was sent or received", evidenceType: "observed" },
    { name: "Reference number", purpose: "Gives the customer an identifier for support conversations", evidenceType: "observed" },
    { name: "View details action", purpose: "Opens a fuller breakdown of the transaction", evidenceType: "observed" },
    { name: "Contact support action", purpose: "Routes the customer to help when something looks wrong", evidenceType: "observed" },
  ],
  informationHierarchy: [
    { statement: "Amount and status are positioned first, suggesting they are the most important facts for the customer.", evidenceType: "inferred" },
    { statement: "The timeline sits below the headline status, offering supporting detail rather than the primary message.", evidenceType: "inferred" },
    { statement: "Support access is positioned as a secondary, lower-emphasis action.", evidenceType: "inferred" },
  ],
  potentialStates: [
    { statement: "Initiated — payment has been started but not yet processed.", evidenceType: "inferred" },
    { statement: "Processing — payment is in transit.", evidenceType: "inferred" },
    { statement: "Delayed — payment is taking longer than expected.", evidenceType: "inferred" },
    { statement: "Completed — funds have arrived.", evidenceType: "inferred" },
    { statement: "Failed — payment could not be completed.", evidenceType: "inferred" },
  ],
  accessibilityObservations: [
    { statement: "Status is communicated with a text label alongside colour, not colour alone.", evidenceType: "observed" },
    { statement: "Contrast between body text and background appears sufficient for the amount and status text.", evidenceType: "inferred" },
    { statement: "Whether the timeline steps are reachable and announced correctly for screen reader users cannot be confirmed from a static image.", evidenceType: "requires_confirmation" },
  ],
  assumptions: [
    { statement: "The customer only ever needs to track one payment at a time from this screen.", evidenceType: "requires_confirmation" },
    { statement: "\"Contact support\" opens a messaging flow pre-filled with the payment reference rather than a generic contact form.", evidenceType: "requires_confirmation" },
    { statement: "The estimated arrival is a range rather than an exact timestamp during processing.", evidenceType: "inferred" },
  ],
  openQuestions: [
    "What happens if the customer taps \"Contact support\" while the payment is still processing normally?",
    "Is the reference number tappable to copy, and is that affordance visible?",
    "How is the failed state differentiated in tone from the delayed state so customers aren't unnecessarily alarmed?",
  ],
};

function genericInterpretation(context: ProductContext): DesignInterpretation {
  const { featureName, productType, userProblem, productObjective } = context;
  return {
    screenType: { statement: `${featureName} screen`, evidenceType: "observed" },
    primaryUserGoal: {
      statement: productObjective,
      evidenceType: "inferred",
    },
    primaryAction: {
      statement: "Complete the primary task presented on this screen.",
      evidenceType: "inferred",
    },
    secondaryActions: [
      { statement: "Return to the previous screen or a related overview.", evidenceType: "inferred" },
      { statement: "Access more detail behind a summary element.", evidenceType: "requires_confirmation" },
    ],
    visibleComponents: [
      { name: "Primary heading", purpose: "Orients the user to what this screen is for", evidenceType: "observed" },
      { name: "Primary action control", purpose: "The main interactive element the design emphasises", evidenceType: "observed" },
      { name: "Supporting content area", purpose: "Provides context or detail supporting the primary action", evidenceType: "inferred" },
    ],
    informationHierarchy: [
      { statement: "The uploaded design's layout implies the primary heading and action take visual priority over supporting content.", evidenceType: "inferred" },
    ],
    potentialStates: [
      { statement: "Default state as shown in the uploaded design.", evidenceType: "observed" },
      { statement: "Loading state while data required by this screen is fetched.", evidenceType: "requires_confirmation" },
      { statement: "Empty or error state if the underlying data is unavailable.", evidenceType: "requires_confirmation" },
    ],
    accessibilityObservations: [
      { statement: "Text contrast and control sizing cannot be fully confirmed from a static screenshot alone.", evidenceType: "requires_confirmation" },
    ],
    assumptions: [
      { statement: "The screen behaves consistently across the states implied by the supplied context.", evidenceType: "requires_confirmation" },
      { statement: `This screen follows common interface patterns for a ${productType.toLowerCase()} product.`, evidenceType: "requires_confirmation" },
    ],
    openQuestions: [
      `Does this screen fully address the stated problem: "${userProblem}"?`,
      `What should happen if the objective — "${productObjective}" — cannot be completed on the first attempt?`,
      "Which elements in this screen are interactive versus purely informational?",
    ],
  };
}

export function getMockInterpretation(context: ProductContext): DesignInterpretation {
  if (isExampleContext(context)) {
    return EXAMPLE_INTERPRETATION;
  }
  return genericInterpretation(context);
}

// ---------------------------------------------------------------------------
// Stage 2 mocks
// ---------------------------------------------------------------------------

function buildOverview(context: ProductContext, interpretation: DesignInterpretation): OverviewOutput {
  return {
    featureSummary: `${context.featureName} gives customers a clear, self-serve way to ${lowerFirst(interpretation.primaryUserGoal.statement)}`,
    userProblem: context.userProblem,
    userGoal: interpretation.primaryUserGoal.statement,
    productObjective: context.productObjective,
    primaryAction: interpretation.primaryAction.statement,
    designRationale: [
      { statement: "The primary status is placed first in the hierarchy so the user's most urgent question is answered immediately.", evidenceType: "inferred" },
      { statement: "Secondary actions are visually subordinate, reducing the chance of accidental or premature use.", evidenceType: "inferred" },
    ],
    importantAssumptions: interpretation.assumptions,
    openQuestions: interpretation.openQuestions,
  };
}

function buildProduct(context: ProductContext, interpretation: DesignInterpretation): ProductOutput {
  return {
    problemStatement: context.userProblem,
    featureObjective: context.productObjective,
    userStory: `As a user of ${context.featureName.toLowerCase()}, I want to ${asClause(interpretation.primaryAction.statement)}, so that I can ${asClause(interpretation.primaryUserGoal.statement)}.`,
    functionalRequirements: [
      `Display the current state described by "${interpretation.screenType.statement}" to the user.`,
      `Surface the primary action: ${interpretation.primaryAction.statement}.`,
      ...interpretation.secondaryActions.slice(0, 2).map((a) => `Support: ${a.statement}`),
    ],
    nonFunctionalRequirements: [
      "The screen should load its primary content within a normal perceived-performance budget for the product.",
      "Status information should update without requiring a full page reload where feasible.",
    ],
    acceptanceCriteria: [
      `Given a user with an active ${context.featureName.toLowerCase()} item, when they open this screen, then the current state is visible without further navigation.`,
      `Given the primary action is available, when the user selects it, then the expected next step is presented.`,
    ],
    risks: [
      "Underlying data required for this screen may not be available in real time in all environments.",
      "Some interpretation of intent is inferred from the design alone and should be confirmed with the design owner.",
    ],
    dependencies: [
      "Confirmed data source for the values shown on this screen.",
      "Design owner sign-off on the assumptions listed in the shared interpretation.",
    ],
    suggestedSuccessMetrics: [
      { name: "Task completion rate", type: "Task completion", rationale: "Measures whether users can complete the primary action without assistance." },
      { name: "Support contact rate", type: "Support contacts", rationale: "A drop after launch would suggest the screen is resolving the user's problem on its own." },
    ],
  };
}

function buildEngineering(interpretation: DesignInterpretation): EngineeringOutput {
  return {
    implementationSummary: `Implements the "${interpretation.screenType.statement}" screen with the primary action "${interpretation.primaryAction.statement}" and its supporting components.`,
    interfaceComponents: interpretation.visibleComponents.map((c) => ({
      name: c.name,
      purpose: c.purpose,
      behaviour: "Behaviour beyond static display is not confirmed from the design alone.",
      evidenceType: c.evidenceType === "observed" ? "observed" : "requires_confirmation",
    })),
    interactionBehaviour: [
      `Selecting the primary action ("${interpretation.primaryAction.statement}") should trigger the screen's core flow.`,
    ],
    requiredInterfaceStates: ["Default", "Loading", "Error", "Empty"],
    validationRules: [
      "No form input validation rules are confirmed from this screen; flag if any input fields exist.",
    ],
    responsiveConsiderations: [
      "Stack supporting content below primary content on narrow viewports.",
      "Ensure the primary action remains reachable without scrolling on small screens where possible.",
    ],
    dataRequirements: interpretation.visibleComponents.map((c) => `Data source for: ${c.name}`),
    potentialDependencies: [
      "Backend endpoint(s) supplying the values shown on this screen (unconfirmed).",
    ],
    accessibilityImplementationNotes: interpretation.accessibilityObservations.map((a) => a.statement),
    engineeringQuestions: [
      "Are any of the displayed values updated in real time, and if so via which mechanism (polling, push, refresh)?",
      ...interpretation.openQuestions,
    ],
  };
}

function buildMarketing(context: ProductContext, interpretation: DesignInterpretation): MarketingOutput {
  return {
    customerFacingDescription: `${context.featureName} helps you ${interpretation.primaryUserGoal.statement.toLowerCase()}`,
    primaryValueProposition: context.productObjective,
    customerBenefits: [
      "A clearer view of what's happening and what to do next.",
      "Fewer moments of uncertainty during the experience.",
    ],
    positioningStatement: `For customers who need to ${asClause(interpretation.primaryUserGoal.statement)}, ${context.featureName} provides clarity that was previously missing.`,
    announcementHeadline: `Introducing ${context.featureName}`,
    shortAnnouncement: `We've launched ${context.featureName.toLowerCase()} so you always know where things stand.`,
    inAppAnnouncement: `New: ${context.featureName} is here. ${context.productObjective}`,
    socialCopy: `No more guessing. ${context.featureName} keeps you in the loop, every step of the way.`,
    emailIntroduction: `We're excited to introduce ${context.featureName.toLowerCase()}, designed to help with: ${context.userProblem}`,
    claimsRequiringValidation: [
      { claim: "Faster resolution", reason: "No timing data has been measured yet for this experience." },
      { claim: "Reduces support contacts", reason: "This is a hoped-for outcome, not a confirmed measured result." },
    ],
  };
}

function buildQa(interpretation: DesignInterpretation): QaOutput {
  return {
    primaryTestObjective: `Verify that the "${interpretation.screenType.statement}" screen accurately reflects state and supports its primary action.`,
    testCases: [
      {
        category: "Happy path",
        scenario: "User opens the screen with a normal, healthy underlying state.",
        action: "Open the screen.",
        expectedResult: `The screen displays "${interpretation.screenType.statement}" with the primary action "${interpretation.primaryAction.statement}" available.`,
        evidenceType: "observed",
      },
      {
        category: "Interaction",
        scenario: "User selects the primary action.",
        action: `Select "${interpretation.primaryAction.statement}".`,
        expectedResult: "The expected next step in the flow is presented.",
        evidenceType: "inferred",
      },
      {
        category: "Error handling",
        scenario: "Underlying data fails to load.",
        action: "Open the screen while the data source is unavailable.",
        expectedResult: "An error state is shown instead of blank or broken content.",
        evidenceType: "requires_confirmation",
      },
      {
        category: "Responsive behaviour",
        scenario: "User views the screen on a small viewport.",
        action: "Open the screen at 320px width.",
        expectedResult: "All content remains legible and reachable without horizontal scrolling.",
        evidenceType: "requires_confirmation",
      },
      {
        category: "Accessibility",
        scenario: "User relies on a screen reader.",
        action: "Navigate the screen using a screen reader.",
        expectedResult: "Status is announced as text, not conveyed by colour alone.",
        evidenceType: "requires_confirmation",
      },
    ],
  };
}

const ROLE_BUILDERS: Record<
  Role,
  (context: ProductContext, interpretation: DesignInterpretation) => unknown
> = {
  product: buildProduct,
  engineering: (_context, interpretation) => buildEngineering(interpretation),
  marketing: buildMarketing,
  qa: (_context, interpretation) => buildQa(interpretation),
};

export function getMockAlignmentPack(
  context: ProductContext,
  interpretation: DesignInterpretation,
  roles: Role[]
): AlignmentPack {
  const pack: AlignmentPack = {
    overview: buildOverview(context, interpretation),
  };
  for (const role of roles) {
    (pack as Record<string, unknown>)[role] = ROLE_BUILDERS[role](context, interpretation);
  }
  return pack;
}

export function getMockRoleOutput(
  context: ProductContext,
  interpretation: DesignInterpretation,
  role: Role
): unknown {
  return ROLE_BUILDERS[role](context, interpretation);
}
