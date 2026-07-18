import { describe, expect, it } from "vitest";
import {
  designInterpretationSchema,
  generatePackRequestSchema,
  productContextSchema,
  refineSectionRequestSchema,
} from "@/lib/schemas";
import { EXAMPLE_CONTEXT, getMockInterpretation } from "@/lib/demo-data";

describe("productContextSchema", () => {
  it("accepts a valid context", () => {
    const result = productContextSchema.safeParse(EXAMPLE_CONTEXT);
    expect(result.success).toBe(true);
  });

  it("rejects a missing required field", () => {
    const result = productContextSchema.safeParse({ ...EXAMPLE_CONTEXT, featureName: undefined });
    expect(result.success).toBe(false);
  });

  it("allows additionalContext to be omitted", () => {
    const result = productContextSchema.safeParse({ ...EXAMPLE_CONTEXT, additionalContext: undefined });
    expect(result.success).toBe(true);
  });
});

describe("designInterpretationSchema", () => {
  it("validates the example mock interpretation", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const result = designInterpretationSchema.safeParse(interpretation);
    expect(result.success).toBe(true);
  });

  it("rejects an invalid evidence type", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const broken = {
      ...interpretation,
      screenType: { statement: "x", evidenceType: "definitely" },
    };
    const result = designInterpretationSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });
});

describe("generatePackRequestSchema", () => {
  it("requires at least one role", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const result = generatePackRequestSchema.safeParse({
      context: EXAMPLE_CONTEXT,
      interpretation,
      roles: [],
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid request", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const result = generatePackRequestSchema.safeParse({
      context: EXAMPLE_CONTEXT,
      interpretation,
      roles: ["product", "qa"],
    });
    expect(result.success).toBe(true);
  });
});

describe("refineSectionRequestSchema", () => {
  it("rejects an invalid instruction", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const result = refineSectionRequestSchema.safeParse({
      context: EXAMPLE_CONTEXT,
      interpretation,
      role: "product",
      currentOutput: {},
      instruction: "rewrite",
    });
    expect(result.success).toBe(false);
  });
});
