import type {
  AlignmentPack,
  DesignInterpretation,
  ProductContext,
  RefineInstruction,
} from "@/lib/schemas";
import type { Role } from "@/lib/types";
import { getMockAlignmentPack, getMockInterpretation } from "@/lib/demo-data";

export class AlignApiError extends Error {}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function analyseDesign(params: {
  context: ProductContext;
  imageDataUrl: string;
  imageName: string;
}): Promise<{ interpretation: DesignInterpretation; isDemoData: boolean }> {
  const form = new FormData();
  form.append("featureName", params.context.featureName);
  form.append("productType", params.context.productType);
  form.append("userProblem", params.context.userProblem);
  form.append("productObjective", params.context.productObjective);
  form.append("additionalContext", params.context.additionalContext ?? "");

  const blob = await (await fetch(params.imageDataUrl)).blob();
  form.append("image", blob, params.imageName || "design.png");

  try {
    const response = await fetch("/api/analyse-design", {
      method: "POST",
      body: form,
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      throw new AlignApiError(body?.error ?? "Analysis request failed.");
    }
    const data = await response.json();
    return { interpretation: data.interpretation, isDemoData: Boolean(data.isDemoData) };
  } catch (error) {
    if (error instanceof AlignApiError) throw error;
    throw new AlignApiError("Could not reach the analysis service. Check your connection and try again.");
  }
}

export async function generatePack(params: {
  context: ProductContext;
  interpretation: DesignInterpretation;
  roles: Role[];
}): Promise<{ pack: AlignmentPack; isDemoData: boolean }> {
  try {
    const response = await fetch("/api/generate-pack", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      throw new AlignApiError(body?.error ?? "Pack generation failed.");
    }
    const data = await response.json();
    return { pack: data.pack, isDemoData: Boolean(data.isDemoData) };
  } catch (error) {
    if (error instanceof AlignApiError) throw error;
    throw new AlignApiError("Could not reach the generation service. Check your connection and try again.");
  }
}

export async function refineSection(params: {
  context: ProductContext;
  interpretation: DesignInterpretation;
  role: Role;
  currentOutput: unknown;
  instruction: RefineInstruction;
}): Promise<{ output: unknown; isDemoData: boolean }> {
  try {
    const response = await fetch("/api/refine-section", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      throw new AlignApiError(body?.error ?? "Refinement failed.");
    }
    const data = await response.json();
    return { output: data.output, isDemoData: Boolean(data.isDemoData) };
  } catch (error) {
    if (error instanceof AlignApiError) throw error;
    throw new AlignApiError("Could not reach the refinement service. Check your connection and try again.");
  }
}

/**
 * Local, offline fallbacks used by "Continue with demo output" after a failed
 * request. These never touch the network.
 */
export async function continueAnalysisWithDemoData(
  context: ProductContext
): Promise<{ interpretation: DesignInterpretation; isDemoData: boolean }> {
  await delay(400);
  return { interpretation: getMockInterpretation(context), isDemoData: true };
}

export async function continuePackWithDemoData(
  context: ProductContext,
  interpretation: DesignInterpretation,
  roles: Role[]
): Promise<{ pack: AlignmentPack; isDemoData: boolean }> {
  await delay(400);
  return { pack: getMockAlignmentPack(context, interpretation, roles), isDemoData: true };
}
