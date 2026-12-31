import path from "path";

import type { StorybookConfig } from "@storybook/marko-webpack";

export default {
  stories: [path.join(process.cwd(), "../../fixtures/**/stories.ts")],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-links",
    "@storybook/addon-webpack5-compiler-swc",
  ],
  framework: {
    name: "@storybook/marko-webpack",
    options: {},
  },
} satisfies StorybookConfig;
