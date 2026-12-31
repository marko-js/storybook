import { createRequire } from "node:module";
import path from "node:path";

import { loadAllPresets } from "storybook/internal/common";

const { resolve } = createRequire(import.meta.url);

test.each(["@storybook/marko-vite", "@storybook/marko-webpack"])(
  "%s can be named by its folder",
  async (name) => {
    // Storybook writes this in monorepos, and adds the `preset` itself.
    const framework = path.dirname(resolve(`${name}/package.json`));
    const presets = await loadAllPresets({
      corePresets: [path.join(framework, "preset")],
      overridePresets: [],
      configDir: path.resolve("tests/frameworks/vite/.storybook"),
    } as any);
    expect(await presets.apply("core")).toHaveProperty("renderer");
  },
);
