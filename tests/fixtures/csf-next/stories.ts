import { expect } from "storybook/test";

import preview from "../../frameworks/vite/.storybook/preview";
import AttrTags from "../attr-tags/index.marko";

const meta = preview.meta({
  title: "CsfNext",
  component: AttrTags,
  args: { header: { description: "From meta" } as any },
  argTypes: {
    header: { "@": { description: { control: "text" } } },
    item: {
      "@": {
        name: { control: "text" },
        count: { control: "number" },
        icon: { "@": { size: { controllable: true } } },
      },
    },
  },
});

export const Default = meta.story();

export const Item = meta.story({
  args: {
    item: { name: "Item", count: 1, icon: { size: "small" } } as any,
  },
});

export const Extended = Item.extend({
  args: { header: { description: "Extended" } as any },
});

Item.test("grows when clicked", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button"));
  await expect(canvas.getByRole("button")).toHaveStyle({ fontSize: "1rem" });
});
