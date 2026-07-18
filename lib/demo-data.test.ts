import { describe, expect, it } from "vitest";
import { alignmentPackSchema, designInterpretationSchema } from "@/lib/schemas";
import {
  EXAMPLE_CONTEXT,
  getMockAlignmentPack,
  getMockInterpretation,
  isExampleContext,
} from "@/lib/demo-data";
import type { ProductContext } from "@/lib/schemas";

describe("isExampleContext", () => {
  it("detects the bundled example by feature name, case-insensitively", () => {
    expect(isExampleContext(EXAMPLE_CONTEXT)).toBe(true);
    expect(isExampleContext({ ...EXAMPLE_CONTEXT, featureName: "PAYMENT TRACKING" })).toBe(true);
  });

  it("does not match an unrelated feature name", () => {
    expect(isExampleContext({ ...EXAMPLE_CONTEXT, featureName: "Faster checkout" })).toBe(false);
  });
});

describe("getMockInterpretation", () => {
  it("returns the rich example interpretation for the bundled example", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    expect(interpretation.screenType.statement).toBe("Payment tracking detail");
    expect(designInterpretationSchema.safeParse(interpretation).success).toBe(true);
  });

  it("returns a context-aware generic interpretation for a custom feature", () => {
    const custom: ProductContext = {
      featureName: "Faster checkout",
      productType: "E-commerce",
      userProblem: "Checkout has too many steps.",
      productObjective: "Reduce checkout abandonment.",
    };
    const interpretation = getMockInterpretation(custom);
    expect(interpretation.screenType.statement).toContain("Faster checkout");
    expect(designInterpretationSchema.safeParse(interpretation).success).toBe(true);
  });
});

describe("getMockAlignmentPack", () => {
  it("only includes selected roles", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const pack = getMockAlignmentPack(EXAMPLE_CONTEXT, interpretation, ["product", "qa"]);
    expect(pack.product).toBeDefined();
    expect(pack.qa).toBeDefined();
    expect(pack.engineering).toBeUndefined();
    expect(pack.marketing).toBeUndefined();
  });

  it("always includes overview and validates against the schema", () => {
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const pack = getMockAlignmentPack(EXAMPLE_CONTEXT, interpretation, [
      "product",
      "engineering",
      "marketing",
      "qa",
    ]);
    expect(pack.overview).toBeDefined();
    expect(alignmentPackSchema.safeParse(pack).success).toBe(true);
  });
});
