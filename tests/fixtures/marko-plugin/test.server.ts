import marko from "@marko/vite";
import { viteFinal } from "@storybook/marko-vite/preset";
import { type PluginOption, resolveConfig } from "vite";

test("the marko plugin is only added to an app without it", async () => {
  // `@storybook/addon-vitest` calls this without the config of the app.
  const { plugins } = await viteFinal!({}, {} as any);
  expect(await countMarkoPlugins([plugins])).toBe(1);
  expect(await countMarkoPlugins([marko(), plugins])).toBe(1);
});

async function countMarkoPlugins(plugins: PluginOption[]) {
  const config = await resolveConfig({ configFile: false, plugins }, "serve");
  return config.plugins.filter(({ name }) => name === "marko-vite:pre").length;
}
