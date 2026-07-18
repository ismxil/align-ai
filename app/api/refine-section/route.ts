import { NextResponse } from "next/server";
import { refineSectionRequestSchema, roleOutputSchemas } from "@/lib/schemas";
import { getMockRoleOutput } from "@/lib/demo-data";
import { isMockMode, refineSectionWithOpenAI } from "@/lib/openai";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const result = refineSectionRequestSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid request.", issues: result.error.issues },
      { status: 400 }
    );
  }

  const { context, interpretation, role, instruction } = result.data;

  if (isMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return NextResponse.json({
      output: getMockRoleOutput(context, interpretation, role),
      isDemoData: true,
    });
  }

  try {
    const output = await refineSectionWithOpenAI({
      context,
      interpretation,
      role,
      currentOutput: result.data.currentOutput,
      instruction,
    });
    const validated = roleOutputSchemas[role].parse(output);
    return NextResponse.json({ output: validated, isDemoData: false });
  } catch (error) {
    console.error("refine-section failed", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We couldn't refine this section right now. Please try again." },
      { status: 502 }
    );
  }
}
