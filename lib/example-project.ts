import type { Dispatch } from "react";
import { EXAMPLE_CONTEXT } from "@/lib/demo-data";
import { fileToDataUrl } from "@/lib/image-utils";
import type { ProjectAction } from "@/lib/project-store";
import { ALL_ROLES } from "@/lib/types";

export const EXAMPLE_IMAGE_PATH = "/example-payment-tracking.png";
export const EXAMPLE_IMAGE_NAME = "payment-tracking-example.png";

export async function loadExampleIntoProject(dispatch: Dispatch<ProjectAction>): Promise<void> {
  const response = await fetch(EXAMPLE_IMAGE_PATH);
  const blob = await response.blob();
  const dataUrl = await fileToDataUrl(blob);

  dispatch({ type: "SET_CONTEXT", context: EXAMPLE_CONTEXT });
  dispatch({ type: "SET_ROLES", roles: [...ALL_ROLES] });
  dispatch({ type: "SET_IMAGE", imageDataUrl: dataUrl, imageName: EXAMPLE_IMAGE_NAME });
}
