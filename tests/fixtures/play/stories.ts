import type { Meta, Story } from "@storybook/marko";
import { expect } from "storybook/test";

import ClickCount, { type Input } from "../click-count/index.marko";
import Button from "../decorators/index.marko";

export default {
  title: "Play",
  component: ClickCount,
} satisfies Meta<Input>;

export const Click: Story<Input> = {
  async play({ canvas, userEvent }) {
    await userEvent.click(canvas.getByRole("button"));
    await expect(canvas.getByText(/Count:/)).toHaveTextContent("Count: 1");
  },
};

export const MountOther: Story<Input> = {
  async play({ mount }) {
    const canvas = await mount(Button, { label: "Mounted" });
    await expect(canvas.getByRole("button")).toHaveTextContent("Mounted");
  },
};

export const SwitchComponent: Story<Input> = {
  args: { count: 0 },
  render: ({ count }): any =>
    count ? { component: Button, input: { label: "Switched" } } : {},
};
