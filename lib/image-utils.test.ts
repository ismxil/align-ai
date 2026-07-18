import { describe, expect, it } from "vitest";
import { bytesToReadableSize, MAX_IMAGE_BYTES, validateImageFile } from "@/lib/image-utils";

describe("validateImageFile", () => {
  it("accepts a valid png under the size limit", () => {
    const result = validateImageFile({ type: "image/png", size: 1024 });
    expect(result.valid).toBe(true);
  });

  it("rejects an unsupported mime type", () => {
    const result = validateImageFile({ type: "image/gif", size: 1024 });
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.error).toMatch(/unsupported/i);
  });

  it("rejects a file over 8 MB", () => {
    const result = validateImageFile({ type: "image/jpeg", size: MAX_IMAGE_BYTES + 1 });
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.error).toMatch(/8 mb/i);
  });

  it("rejects an empty file", () => {
    const result = validateImageFile({ type: "image/webp", size: 0 });
    expect(result.valid).toBe(false);
  });
});

describe("bytesToReadableSize", () => {
  it("formats bytes, kilobytes, and megabytes", () => {
    expect(bytesToReadableSize(500)).toBe("500 B");
    expect(bytesToReadableSize(2048)).toBe("2 KB");
    expect(bytesToReadableSize(5 * 1024 * 1024)).toBe("5.0 MB");
  });
});
