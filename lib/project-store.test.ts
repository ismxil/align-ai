import { describe, expect, it, beforeEach, vi } from "vitest";
import {
  PROJECT_STORAGE_KEY,
  clearProject,
  createEmptyProject,
  isValidProjectShape,
  loadProject,
  projectReducer,
  saveProject,
} from "@/lib/project-store";
import { EXAMPLE_CONTEXT, getMockInterpretation } from "@/lib/demo-data";

describe("projectReducer", () => {
  it("sets context fields via SET_CONTEXT without clobbering others", () => {
    const initial = createEmptyProject();
    const next = projectReducer(initial, {
      type: "SET_CONTEXT",
      context: { featureName: "Faster checkout" },
    });
    expect(next.context.featureName).toBe("Faster checkout");
    expect(next.context.productType).toBe(initial.context.productType);
  });

  it("moves to review status when an interpretation is set", () => {
    const initial = createEmptyProject();
    const interpretation = getMockInterpretation(EXAMPLE_CONTEXT);
    const next = projectReducer(initial, {
      type: "SET_INTERPRETATION",
      interpretation,
      isDemoData: true,
    });
    expect(next.status).toBe("review");
    expect(next.interpretation).toEqual(interpretation);
    expect(next.isDemoData).toBe(true);
  });

  it("ignores UPDATE_INTERPRETATION when no interpretation exists yet", () => {
    const initial = createEmptyProject();
    const next = projectReducer(initial, {
      type: "UPDATE_INTERPRETATION",
      interpretation: { openQuestions: ["test"] },
    });
    expect(next).toBe(initial);
  });

  it("resets to a fresh draft project", () => {
    const initial = createEmptyProject();
    const withContext = projectReducer(initial, {
      type: "SET_CONTEXT",
      context: { featureName: "Something" },
    });
    const reset = projectReducer(withContext, { type: "RESET" });
    expect(reset.context.featureName).toBe("");
    expect(reset.status).toBe("draft");
  });
});

describe("localStorage persistence", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
  });

  it("returns null when nothing is stored", () => {
    expect(loadProject()).toBeNull();
  });

  it("round-trips a saved project", () => {
    const project = createEmptyProject();
    expect(saveProject(project)).toBe(true);
    expect(loadProject()).toEqual(project);
  });

  it("guards against corrupted JSON", () => {
    (window as unknown as { localStorage: Storage }).localStorage.setItem(
      PROJECT_STORAGE_KEY,
      "{not valid json"
    );
    expect(loadProject()).toBeNull();
  });

  it("guards against valid JSON with the wrong shape", () => {
    (window as unknown as { localStorage: Storage }).localStorage.setItem(
      PROJECT_STORAGE_KEY,
      JSON.stringify({ unrelated: true })
    );
    expect(loadProject()).toBeNull();
  });

  it("clears stored project data", () => {
    const project = createEmptyProject();
    saveProject(project);
    clearProject();
    expect(loadProject()).toBeNull();
  });
});

describe("isValidProjectShape", () => {
  it("accepts a well-formed project", () => {
    expect(isValidProjectShape(createEmptyProject())).toBe(true);
  });

  it("rejects null and arrays", () => {
    expect(isValidProjectShape(null)).toBe(false);
    expect(isValidProjectShape([])).toBe(false);
  });
});
