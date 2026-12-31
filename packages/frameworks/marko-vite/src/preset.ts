import { hasVitePlugins } from "@storybook/builder-vite";
import type { PresetProperty } from "storybook/internal/types";
import type { Plugin } from "vite";

import type { StorybookConfig } from "./types.ts";

export const core: PresetProperty<"core"> = async (config, options) => {
  const framework = await options.presets.apply("framework");

  return {
    ...config,
    builder: {
      name: import.meta.resolve("@storybook/builder-vite"),
      options:
        typeof framework === "string" ? {} : framework.options.builder || {},
    },
    renderer: import.meta.resolve("@storybook/marko/preset"),
  };
};

export const viteFinal: StorybookConfig["viteFinal"] = async (viteConfig) => {
  const { mergeConfig } = await import("vite");
  return mergeConfig(viteConfig, {
    resolve: {
      alias: [
        {
          // Fixes https://github.com/storybookjs/storybook/issues/23147
          find: /^~/,
          replacement: "",
        },
      ],
    },
    plugins:
      // Ensure @marko/vite included unless already added.
      (await hasVitePlugins(viteConfig.plugins || [], ["marko-vite:pre"]))
        ? []
        : (await import("@marko/vite")).default().map(unlessAdded),
  });
};

/**
 * `@storybook/addon-vitest` adds these plugins to those of the app without
 * passing them to `viteFinal`, so leave them out once Vite has both.
 */
function unlessAdded(plugin: Plugin, _: number, ours: Plugin[]): Plugin {
  const { apply } = plugin;
  plugin.apply = (config, env) =>
    (typeof apply === "function"
      ? apply(config, env)
      : !apply || apply === env.command) &&
    !(config.plugins as any[])
      .flat(Infinity)
      .some(
        (other) => other?.name === "marko-vite:pre" && !ours.includes(other),
      );
  return plugin;
}
