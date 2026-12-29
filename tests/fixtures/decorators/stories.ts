import type { Meta, Story } from "@storybook/marko";

import Decorator from "./decorator.marko";
import Decorated, { type Input } from "./index.marko";

export default {
  title: "Decorators",
  component: Decorated,
  decorators: [
    () => ({ component: Decorator, input: { title: "Decorated" } }) as any,
  ],
} as Meta<Input>;

export const Default = {
  args: { label: "Click me" },
} as Story<Input>;
