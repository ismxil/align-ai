import { describe, expect, it } from "vitest";
import { exportAlignmentPackToMarkdown, exportFileName } from "@/lib/export-markdown";
import { EXAMPLE_CONTEXT, getMockAlignmentPack, getMockInterpretation } from "@/lib/demo-data";

describe("exportFileName", () => {
  it("slugifies the feature name", () => {
    expect(exportFileName("Payment tracking")).toBe(
      "align-ai-payment-tracking-alignment-pack.md"
    );
  });

  it("handles punctuation and casing", () => {
    expect(exportFileName("Faster Checkout!! 2.0")).toBe(
      "align-ai-faster-checkout-2-0-alignment-pack.md"
    );
  });
});

describe("exportAlignmentPackToMarkdown", () => {
  const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
  const pack = getMockAlignmentPack(EXAMPLE_CONTEXT, interpretation, [
    "product",
    "engineering",
    "marketing",
    "qa",
  ]);

  it("includes only the selected role sections", () => {
    const markdown = exportAlignmentPackToMarkdown(EXAMPLE_CONTEXT, interpretation, pack, [
      "product",
      "qa",
    ]);
    expect(markdown).toContain("## Product");
    expect(markdown).toContain("## QA");
    expect(markdown).not.toContain("## Engineering");
    expect(markdown).not.toContain("## Marketing");
  });

  it("always includes context, interpretation, and overview", () => {
    const markdown = exportAlignmentPackToMarkdown(EXAMPLE_CONTEXT, interpretation, pack, ["product"]);
    expect(markdown).toContain("## Feature context");
    expect(markdown).toContain("## Approved design interpretation");
    expect(markdown).toContain("## Overview");
  });

  it("labels evidence types instead of relying on formatting alone", () => {
    const markdown = exportAlignmentPackToMarkdown(EXAMPLE_CONTEXT, interpretation, pack, ["qa"]);
    expect(markdown).toMatch(/\[Observed\]|\[Inferred\]|\[Requires confirmation\]/);
  });
});
