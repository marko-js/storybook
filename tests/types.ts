import type { Decorator, Meta, Story } from "@storybook/marko";

import BodyContent, { type Input } from "./fixtures/body-content/index.marko";
import Decorated from "./fixtures/decorators/index.marko";

export default {
  component: BodyContent,
  subcomponents: { Decorated },
  argTypes: {
    // @ts-expect-error: not a boolean
    heading: { controllable: "yes" },
    // @ts-expect-error: not a boolean, "text" or "html"
    renderBody: { bodyContent: 1 },
  },
} satisfies Meta<Input>;

export const AnyDecorator: Decorator = () => ({
  component: Decorated,
  input: { label: "Label" },
});

export const StoryDecorator: Story<Input> = { decorators: [AnyDecorator] };

export const StoryComponent: Story<Input> = {
  play({ component }) {
    // @ts-expect-error: the component takes the input of the story
    component! satisfies Marko.Template<{ label: string }>;
  },
};

export const MountInput: Story<Input> = {
  async play({ mount }) {
    await mount(Decorated, { label: "Label" });
    // @ts-expect-error: `label` is a string
    await mount(Decorated, { label: 1 });
  },
};

export const StoryInput: Story<Input> = {
  // @ts-expect-error: `heading` is a string
  render: () => ({ input: { heading: 1 } }),
};
