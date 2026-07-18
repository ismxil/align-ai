import { NextResponse } from "next/server";
import { productContextSchema, designInterpretationSchema } from "@/lib/schemas";
import { validateImageFile } from "@/lib/image-utils";
import { getMockInterpretation } from "@/lib/demo-data";
import { analyseDesignWithOpenAI, isMockMode } from "@/lib/openai";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const context = {
    featureName: String(formData.get("featureName") ?? ""),
    productType: String(formData.get("productType") ?? ""),
    userProblem: String(formData.get("userProblem") ?? ""),
    productObjective: String(formData.get("productObjective") ?? ""),
    additionalContext: String(formData.get("additionalContext") ?? ""),
  };

  const contextResult = productContextSchema.safeParse(context);
  if (!contextResult.success) {
    return NextResponse.json(
      { error: "Missing or invalid product context.", issues: contextResult.error.issues },
      { status: 400 }
    );
  }

  const image = formData.get("image");
  if (!(image instanceof File)) {
    return NextResponse.json({ error: "An image file is required." }, { status: 400 });
  }

  const imageValidation = validateImageFile(image);
  if (!imageValidation.valid) {
    return NextResponse.json({ error: imageValidation.error }, { status: 400 });
  }

  if (isMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return NextResponse.json({
      interpretation: getMockInterpretation(contextResult.data),
      isDemoData: true,
    });
  }

  try {
    const buffer = Buffer.from(await image.arrayBuffer());
    const imageDataUrl = `data:${image.type};base64,${buffer.toString("base64")}`;
    const interpretation = await analyseDesignWithOpenAI({
      context: contextResult.data,
      imageDataUrl,
    });
    const validated = designInterpretationSchema.parse(interpretation);
    return NextResponse.json({ interpretation: validated, isDemoData: false });
  } catch (error) {
    console.error("analyse-design failed", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We couldn't analyse this design right now. Please try again." },
      { status: 502 }
    );
  }
}
