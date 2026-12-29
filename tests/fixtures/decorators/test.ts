import { render, screen } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";
import { expect } from "playwright/test";

import { testPage } from "../../test-page";
import * as stories from "./stories";

const { Default } = composeStories(stories);

describe("decorators", () => {
  test("wrap a composed story", async () => {
    await render(Default);
    expect(screen.getByText("Decorated")).not.toBeNull();
    expect(screen.getByText("Click me")).not.toBeNull();
  });

  // The test apps do not have `@storybook/addon-docs`.
  testPage((getPage) => {
    test("wrap a story", async () => {
      const page = await getPage();
      await page.goto(`/iframe.html?id=${Default.id}&viewMode=story`);
      await expect(page.getByText("Decorated")).toBeVisible({ timeout: 60000 });
      await expect(page.getByText("Click me")).toBeVisible();
    });
  });
});
