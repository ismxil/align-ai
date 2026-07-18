import type {
  AlignmentPack,
  DesignInterpretation,
  ProductContext,
  Role,
} from "@/lib/schemas";

export type { Role };

export type ProjectStatus =
  | "draft"
  | "analysing"
  | "review"
  | "generating"
  | "complete"
  | "error";

export type AlignProject = {
  id: string;
  context: ProductContext;
  selectedRoles: Role[];
  imageDataUrl?: string;
  imageName?: string;
  interpretation?: DesignInterpretation;
  alignmentPack?: AlignmentPack;
  status: ProjectStatus;
  isDemoData: boolean;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
};

export const ALL_ROLES: Role[] = ["product", "engineering", "marketing", "qa"];

export const ROLE_LABELS: Record<Role, string> = {
  product: "Product",
  engineering: "Engineering",
  marketing: "Marketing",
  qa: "QA",
};

export const PRODUCT_TYPE_OPTIONS = [
  "Financial product",
  "E-commerce",
  "SaaS",
  "Marketplace",
  "Healthcare",
  "Travel",
  "Internal tool",
  "Other",
] as const;
