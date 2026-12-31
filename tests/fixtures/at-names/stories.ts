import type { Meta, Story } from "@storybook/marko";

import AtNames, { type Input } from "./index.marko";

export default {
  title: "AtNames",
  component: AtNames,
} as Meta<Input>;

export const Default = {
  render: () => ({ input: { "@title": "Hello", "@action.href": "/more" } }),
} as Story<Input>;
