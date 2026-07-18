import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import {
  alignmentPackSchema,
  designInterpretationSchema,
  roleOutputSchemas,
  type AlignmentPack,
  type DesignInterpretation,
  type ProductContext,
  type RefineInstruction,
  type Role,
  type RoleOutputMap,
} from "@/lib/schemas";
import {
  ALIGNMENT_PACK_SYSTEM_PROMPT,
  DESIGN_INTERPRETATION_SYSTEM_PROMPT,
  refineInstructionCopy,
} from "@/lib/prompts";
import { z } from "zod";

const DEFAULT_MODEL = "gpt-4o-mini";

export function getModel(): string {
  return process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
}

export function isMockMode(): boolean {
  return !process.env.OPENAI_API_KEY || process.env.NEXT_PUBLIC_DEMO_MODE === "true";
}

function getClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }
  return new OpenAI({ apiKey });
}

function contextSummary(context: ProductContext): string {
  return [
    `Feature name: ${context.featureName}`,
    `Product type: ${context.productType}`,
    `User problem: ${context.userProblem}`,
    `Product objective: ${context.productObjective}`,
    context.additionalContext ? `Additional context: ${context.additionalContext}` : undefined,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function analyseDesignWithOpenAI(params: {
  context: ProductContext;
  imageDataUrl: string;
}): Promise<DesignInterpretation> {
  const client = getClient();

  const response = await client.responses.parse({
    model: getModel(),
    input: [
      { role: "system", content: DESIGN_INTERPRETATION_SYSTEM_PROMPT },
      {
        role: "user",
        content: [
          { type: "input_text", text: contextSummary(params.context) },
          { type: "input_image", image_url: params.imageDataUrl, detail: "auto" },
        ],
      },
    ],
    text: { format: zodTextFormat(designInterpretationSchema, "design_interpretation") },
  });

  if (!response.output_parsed) {
    throw new Error("The model did not return a parsed design interpretation.");
  }
  return designInterpretationSchema.parse(response.output_parsed);
}

export async function generatePackWithOpenAI(params: {
  context: ProductContext;
  interpretation: DesignInterpretation;
  roles: Role[];
}): Promise<AlignmentPack> {
  const client = getClient();

  const shape: Record<string, z.ZodTypeAny> = { overview: alignmentPackSchema.shape.overview };
  for (const role of params.roles) {
    shape[role] = roleOutputSchemas[role];
  }
  const scopedSchema = z.object(shape);

  const response = await client.responses.parse({
    model: getModel(),
    input: [
      { role: "system", content: ALIGNMENT_PACK_SYSTEM_PROMPT },
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: [
              `Product context:\n${contextSummary(params.context)}`,
              `Approved design interpretation (JSON):\n${JSON.stringify(params.interpretation)}`,
              `Selected roles: ${params.roles.join(", ")}`,
            ].join("\n\n"),
          },
        ],
      },
    ],
    text: { format: zodTextFormat(scopedSchema, "alignment_pack") },
  });

  if (!response.output_parsed) {
    throw new Error("The model did not return a parsed alignment pack.");
  }
  return alignmentPackSchema.parse(response.output_parsed);
}

export async function refineSectionWithOpenAI(params: {
  context: ProductContext;
  interpretation: DesignInterpretation;
  role: Role;
  currentOutput: unknown;
  instruction: RefineInstruction;
}): Promise<RoleOutputMap[Role]> {
  const client = getClient();
  const roleSchema = roleOutputSchemas[params.role];

  const response = await client.responses.parse({
    model: getModel(),
    input: [
      { role: "system", content: ALIGNMENT_PACK_SYSTEM_PROMPT },
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: [
              `Product context:\n${contextSummary(params.context)}`,
              `Approved design interpretation (JSON):\n${JSON.stringify(params.interpretation)}`,
              `Current ${params.role} output (JSON):\n${JSON.stringify(params.currentOutput)}`,
              `Instruction: ${refineInstructionCopy(params.instruction)}`,
            ].join("\n\n"),
          },
        ],
      },
    ],
    text: { format: zodTextFormat(roleSchema, `${params.role}_output`) },
  });

  if (!response.output_parsed) {
    throw new Error("The model did not return a parsed role output.");
  }
  return roleSchema.parse(response.output_parsed) as RoleOutputMap[Role];
}
