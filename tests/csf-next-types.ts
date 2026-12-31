import type { Decorator } from "@storybook/marko";

import AttrTags from "./fixtures/attr-tags/index.marko";
import BodyContent from "./fixtures/body-content/index.marko";
import Decorated from "./fixtures/decorators/index.marko";
import preview from "./frameworks/vite/.storybook/preview";

const themed: Decorator<{ theme: "light" | "dark" }> = (story) => story();

const meta = preview.meta({
  component: Decorated,
  subcomponents: { BodyContent },
  args: { label: "Label" },
});

export const MetaArgs = meta.story();

// @ts-expect-error: `label` is a string
export const WrongArg = meta.story({ args: { label: 1 } });

preview.meta({
  component: Decorated,
  args: {
    // @ts-expect-error: `label` is a string
    label: 1,
  },
});

preview.meta({
  component: AttrTags,
  argTypes: {
    // @ts-expect-error: not a boolean
    header: { controllable: 1 },
  },
});

export const Render = meta.story({
  render: () => ({ component: BodyContent }),
});

// What `storybook automigrate csf-factories` writes for a function.
export const RenderShorthand = meta.story(() => ({ component: BodyContent }));
export const RenderInput = meta.story(() => ({ input: { label: "Label" } }));

export const WithDecorator = preview
  .meta({ component: Decorated, decorators: [themed] })
  // @ts-expect-error: the decorator needs a `theme`
  .story({ args: { label: "Label" } });

const rendered = preview.meta({
  component: Decorated,
  render: (args: { label: string; more: string }) => ({
    component: Decorated,
    input: args,
  }),
});

export const RenderArgs = rendered.story({
  args: { label: "Label", more: "" },
});

// @ts-expect-error: `render` needs `more`
export const MissingRenderArg = rendered.story({ args: { label: "Label" } });

const combined = preview.meta({
  component: Decorated,
  render: ({ label, more }: { label: string; more: string }) => ({
    component: Decorated,
    input: { label: label + more },
  }),
});

export const CombinedArgs = combined.story({
  args: { label: "Label", more: "" },
  render: ({ label }) => ({ component: Decorated, input: { label } }),
});

preview.meta({
  component: BodyContent,
  // @ts-expect-error: the input of the component needs a `heading`
  render: () => ({ component: BodyContent, input: {} }),
});

export const Typed = meta
  .type<{ args: { size: number } }>()
  .story({ args: { size: 1 } });

MetaArgs.test("is typed", async ({ args, component, mount }) => {
  args.label satisfies string;
  await mount(Decorated, { label: "Label" });
  // @ts-expect-error: the component takes the input of the story
  component! satisfies Marko.Template<{ size: number }>;
});
