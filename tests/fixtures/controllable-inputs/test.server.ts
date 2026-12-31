import { render } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";

import * as stories from "./stories";

const { InitialValues } = composeStories(stories);

test("controllable-inputs can render on the server", async () => {
  const { getByRole } = await render(InitialValues);
  expect(getByRole("button", { name: "ON" })).toBeTruthy();
});
