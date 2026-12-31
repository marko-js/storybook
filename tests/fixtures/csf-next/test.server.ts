import { render } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";

import * as stories from "./stories";

const { Item } = composeStories(stories);

test("csf-next can render on the server", async () => {
  const { getByText } = await render(Item);
  expect(getByText("From meta")).toBeTruthy();
});
