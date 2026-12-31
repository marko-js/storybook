import { render, screen } from "@marko/testing-library";
import {
  composeStories,
  definePreview,
  setProjectAnnotations,
} from "@storybook/marko";
import { expect } from "playwright/test";

import preview from "../../frameworks/vite/.storybook/preview";
import { testPage } from "../../test-page";
import AttrTags from "../attr-tags/index.marko";
import * as attrTags from "../attr-tags/stories";
import * as stories from "./stories";

const { Default, Extended, Item } = composeStories(stories);
const initialTimeout = { timeout: 60000 };

describe("csf-next", () => {
  describe("testing", () => {
    test("can render a story of only the meta", async () => {
      await render(Default);
      expect(screen.getByText("From meta")).toBeTruthy();
    });

    test("can render an extended story", async () => {
      await render(Extended);
      expect(screen.getByText("Extended")).toBeTruthy();
      expect(screen.getByText(/Item/).textContent).toContain("(1)");
    });

    test("can replace an attribute tag", async () => {
      const { container } = await render(Item, {
        header: { description: "Test" } as any,
      });
      expect(container.querySelector("h1")!.textContent).toContain("Test");
    });

    test("can render an older story next to it", async () => {
      await render(composeStories(attrTags).InitialValues);
      expect(screen.getByText("Hello")).toBeTruthy();
      expect(screen.getByText(/world/).textContent).toContain("(5)");
    });

    test("can replace an attribute tag of an older story", async () => {
      const { InitialValues } = composeStories(attrTags, preview.composed);
      await render(InitialValues, { header: { description: "Test" } as any });
      expect(screen.getByText("Test")).toBeTruthy();
    });

    test("keeps the global config of its own preview", () => {
      const story = definePreview({ parameters: { from: "own" } })
        .meta({ component: AttrTags })
        .story({});
      setProjectAnnotations(definePreview({ parameters: { from: "global" } }));
      expect(composeStories({ story }).story.parameters.from).toBe("own");
      expect(composeStories(attrTags).InitialValues.parameters.from).toBe(
        "global",
      );
    });

    test("can run a story", async () => {
      await stories.Item.run();
      expect(document.body.textContent).toContain("From meta");
    });
  });

  testPage((getPage) => {
    test("renders in storybook", async () => {
      const page = await getPage();
      const frame = page.frameLocator("#storybook-preview-iframe");
      await page.goto(`/?path=/story/${Extended.id}`);
      await expect(
        frame.getByRole("heading", { name: "Extended" }),
      ).toBeVisible(initialTimeout);
      await expect(frame.getByText("Item (1)")).toBeVisible();
      await page.getByRole("textbox").first().fill("Changed");
      await expect(
        frame.getByRole("heading", { name: "Changed" }),
      ).toBeVisible();
    });
  });
});
