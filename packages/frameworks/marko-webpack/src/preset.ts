import type { PresetProperty } from "storybook/internal/types";

import type { StorybookConfig } from "./types.ts";

export const core: PresetProperty<"core"> = async (config, options) => {
  const framework = await options.presets.apply("framework");

  return {
    ...config,
    builder: {
      name: import.meta.resolve("@storybook/builder-webpack5"),
      options:
        typeof framework === "string" ? {} : framework.options.builder || {},
    },
    renderer: import.meta.resolve("@storybook/marko/preset"),
  };
};

export const webpackFinal: StorybookConfig["webpackFinal"] = async (
  baseConfig,
) => {
  return {
    ...baseConfig,
    module: {
      ...baseConfig.module,
      rules: [
        ...baseConfig.module!.rules!,
        {
          test: /\.marko$/,
          loader: "@marko/webpack/loader",
        },
      ],
    },
  };
};
