import { render, screen } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";

import * as stories from "./stories";

const { Default } = composeStories(stories);

test("input whose name starts with `@` is passed as is", async () => {
  await render(Default);
  expect(screen.getByRole("heading").textContent).toBe("Hello");
  expect(screen.getByRole("link").getAttribute("href")).toBe("/more");
});
