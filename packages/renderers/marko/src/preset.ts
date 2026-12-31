import { fileURLToPath } from "node:url";

import type { PresetProperty } from "storybook/internal/types";

export const previewAnnotations: PresetProperty<"previewAnnotations"> = (
  input = [],
) => [...input, fileURLToPath(import.meta.resolve("./entry-preview.js"))];
