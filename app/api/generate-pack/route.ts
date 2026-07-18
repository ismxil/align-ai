import { NextResponse } from "next/server";
import { generatePackRequestSchema, alignmentPackSchema, type AlignmentPack } from "@/lib/schemas";
import { getMockAlignmentPack } from "@/lib/demo-data";
import { generatePackWithOpenAI, isMockMode } from "@/lib/openai";
import type { Role } from "@/lib/types";

function scopeToRoles(pack: AlignmentPack, roles: Role[]): AlignmentPack {
  const scoped: AlignmentPack = { overview: pack.overview };
  for (const role of roles) {
    (scoped as Record<string, unknown>)[role] = (pack as Record<string, unknown>)[role];
  }
  return scoped;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const result = generatePackRequestSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid request.", issues: result.error.issues },
      { status: 400 }
    );
  }

  const { context, interpretation, roles } = result.data;

  if (isMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return NextResponse.json({
      pack: getMockAlignmentPack(context, interpretation, roles),
      isDemoData: true,
    });
  }

  try {
    const pack = await generatePackWithOpenAI({ context, interpretation, roles });
    const validated = alignmentPackSchema.parse(scopeToRoles(pack, roles));
    return NextResponse.json({ pack: validated, isDemoData: false });
  } catch (error) {
    console.error("generate-pack failed", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We couldn't generate the alignment pack right now. Please try again." },
      { status: 502 }
    );
  }
}
