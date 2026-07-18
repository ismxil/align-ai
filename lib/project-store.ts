import type { AlignProject, ProjectStatus, Role } from "@/lib/types";
import { ALL_ROLES } from "@/lib/types";
import type { AlignmentPack, DesignInterpretation, ProductContext } from "@/lib/schemas";

export const PROJECT_STORAGE_KEY = "align-ai-project-v1";

const EMPTY_CONTEXT: ProductContext = {
  featureName: "",
  productType: "",
  userProblem: "",
  productObjective: "",
  additionalContext: "",
};

function nowIso(): string {
  return new Date().toISOString();
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `align-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createEmptyProject(): AlignProject {
  const timestamp = nowIso();
  return {
    id: generateId(),
    context: { ...EMPTY_CONTEXT },
    selectedRoles: [...ALL_ROLES],
    status: "draft",
    isDemoData: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------

export type ProjectAction =
  | { type: "RESET" }
  | { type: "SET_CONTEXT"; context: Partial<ProductContext> }
  | { type: "SET_ROLES"; roles: Role[] }
  | { type: "SET_IMAGE"; imageDataUrl: string; imageName: string }
  | { type: "REMOVE_IMAGE" }
  | { type: "SET_STATUS"; status: ProjectStatus; errorMessage?: string }
  | { type: "SET_INTERPRETATION"; interpretation: DesignInterpretation; isDemoData: boolean }
  | { type: "UPDATE_INTERPRETATION"; interpretation: Partial<DesignInterpretation> }
  | { type: "SET_ALIGNMENT_PACK"; pack: AlignmentPack; isDemoData: boolean }
  | { type: "UPDATE_ROLE_OUTPUT"; role: Role; output: unknown }
  | { type: "LOAD_PROJECT"; project: AlignProject };

export function projectReducer(state: AlignProject, action: ProjectAction): AlignProject {
  const touch = <T extends AlignProject>(next: T): T => ({
    ...next,
    updatedAt: nowIso(),
  });

  switch (action.type) {
    case "RESET":
      return createEmptyProject();

    case "LOAD_PROJECT":
      return action.project;

    case "SET_CONTEXT":
      return touch({
        ...state,
        context: { ...state.context, ...action.context },
      });

    case "SET_ROLES":
      return touch({ ...state, selectedRoles: action.roles });

    case "SET_IMAGE":
      return touch({
        ...state,
        imageDataUrl: action.imageDataUrl,
        imageName: action.imageName,
      });

    case "REMOVE_IMAGE":
      return touch({ ...state, imageDataUrl: undefined, imageName: undefined });

    case "SET_STATUS":
      return touch({ ...state, status: action.status, errorMessage: action.errorMessage });

    case "SET_INTERPRETATION":
      return touch({
        ...state,
        interpretation: action.interpretation,
        status: "review",
        isDemoData: action.isDemoData,
        errorMessage: undefined,
      });

    case "UPDATE_INTERPRETATION":
      if (!state.interpretation) return state;
      return touch({
        ...state,
        interpretation: { ...state.interpretation, ...action.interpretation },
      });

    case "SET_ALIGNMENT_PACK":
      return touch({
        ...state,
        alignmentPack: action.pack,
        status: "complete",
        isDemoData: action.isDemoData,
        errorMessage: undefined,
      });

    case "UPDATE_ROLE_OUTPUT":
      if (!state.alignmentPack) return state;
      return touch({
        ...state,
        alignmentPack: { ...state.alignmentPack, [action.role]: action.output },
      });

    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// localStorage persistence (guarded against corrupted/missing data)
// ---------------------------------------------------------------------------

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isValidProjectShape(value: unknown): value is AlignProject {
  if (!isPlainObject(value)) return false;
  const requiredStringFields = ["id", "status", "createdAt", "updatedAt"];
  if (!requiredStringFields.every((field) => typeof value[field] === "string")) {
    return false;
  }
  if (!isPlainObject(value.context)) return false;
  if (!Array.isArray(value.selectedRoles)) return false;
  return true;
}

export function loadProject(): AlignProject | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROJECT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidProjectShape(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveProject(project: AlignProject): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(project));
    return true;
  } catch {
    return false;
  }
}

export function clearProject(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROJECT_STORAGE_KEY);
  } catch {
    // ignore storage failures
  }
}
