import type { Meta, Story } from "@storybook/marko";

import Decorator from "./decorator.marko";
import BodyContent, { type Input } from "./index.marko";

export default {
  title: "BodyContent",
  component: BodyContent,
  argTypes: {
    heading: { controllable: true },
    renderBody: { bodyContent: true, control: "text" },
  },
  parameters: {
    docs: {
      extractArgTypes: () => ({ heading: { description: "Extracted" } }),
    },
  },
  args: {
    heading: "Heading",
    renderBody: "<b>Body</b>" as any,
  },
} as Meta<Input>;

export const Text = {} as Story<Input>;

export const Html = {
  argTypes: { renderBody: { bodyContent: "html" } },
} as Story<Input>;

export const Decorated = {
  decorators: [
    () => ({ component: Decorator, input: { heading: "Decorated" } }),
  ],
} as Story<Input>;

export const Changed = {
  ...Html,
  decorators: [
    (Story) => {
      const story = Story();
      story.input!.renderBody = "<i>Changed</i>";
      return story;
    },
  ],
} as Story<Input>;

export const Copied = {
  ...Html,
  decorators: [
    (Story) => ({ ...Story() }),
    ...(Decorated.decorators as []),
    (Story) => ({ ...Story() }),
  ],
} as Story<Input>;

export const DecoratedTwice = {
  decorators: [
    ...(Decorated.decorators as []),
    (Story, { args }) => {
      Story({ args: { ...args, heading: "Changed" } });
      return { component: Decorator, input: { heading: "Outer" } };
    },
  ],
} as Story<Input>;

export const DecoratedRender = {
  ...Decorated,
  render: (args) => ({ input: args }),
} as Story<Input>;

export const NativeBody = {
  render: () => ({
    input: {
      heading: "Heading",
      renderBody: ((out: Marko.Out) => out.write("<b>Native</b>")) as any,
    },
  }),
} as Story<Input>;
