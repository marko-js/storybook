import { render } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";
import { expect } from "playwright/test";

import { testPage } from "../../test-page";
import * as stories from "./stories";

const {
  Text,
  Html,
  Changed,
  Copied,
  Decorated,
  DecoratedTwice,
  DecoratedRender,
  NativeBody,
} = composeStories(stories);
const initialTimeout = { timeout: 60000 };

describe("body-content", () => {
  describe("testing", () => {
    test("renders text", async () => {
      const { container } = await render(Text);
      expect(container.querySelector("section")!.textContent).toContain(
        "<b>Body</b>",
      );
    });

    test("renders html", async () => {
      const { container } = await render(Html);
      expect(container.querySelector("b")!.textContent).toBe("Body");
    });

    test("renders html changed by a decorator", async () => {
      const { container } = await render(Changed);
      expect(container.querySelector("i")!.textContent).toBe("Changed");
      expect(Html.args.renderBody).toBe("<b>Body</b>");
    });

    test("does not wrap the copy of a story in itself", async () => {
      const { container } = await render(Copied);
      expect(container.querySelectorAll("fieldset")).toHaveLength(1);
      expect(container.querySelectorAll("section")).toHaveLength(1);
      expect(container.querySelector("legend")!.textContent).toBe("Decorated");
      expect(container.querySelector("b")!.textContent).toBe("Body");
    });

    test("wraps twice in the same component", async () => {
      const { container } = await render(DecoratedTwice);
      expect(container.querySelectorAll("fieldset")).toHaveLength(2);
      expect(container.querySelector("h2")!.textContent).toBe("Changed");
    });

    test("wraps a custom render that uses the component of its meta", async () => {
      const { container } = await render(DecoratedRender);
      expect(container.querySelector("fieldset section")).not.toBeNull();
    });

    test("keeps a body that a custom render returns", async () => {
      const { container } = await render(NativeBody);
      expect(container.querySelector("b")!.textContent).toBe("Native");
    });
  });

  testPage((getPage) => {
    test("renders inline in the docs", async () => {
      const page = await getPage();
      await page.goto("/iframe.html?id=bodycontent--docs&viewMode=docs");
      await expect(
        page.locator("#storybook-docs section").first(),
      ).toContainText("<b>Body</b>", initialTimeout);
      await expect(page.getByText("Extracted")).toBeVisible();
    });

    test("renders text", async () => {
      const page = await getPage();
      await page.goto(`/iframe.html?id=${Text.id}&viewMode=story`);
      await expect(page.locator("section")).toContainText(
        "<b>Body</b>",
        initialTimeout,
      );
    });

    test("renders html", async () => {
      const page = await getPage();
      await page.goto(`/iframe.html?id=${Html.id}&viewMode=story`);
      await expect(page.locator("section b")).toHaveText(
        "Body",
        initialTimeout,
      );
    });

    test("renders html changed by a decorator", async () => {
      const page = await getPage();
      await page.goto(`/iframe.html?id=${Changed.id}&viewMode=story`);
      await expect(page.locator("section i")).toHaveText(
        "Changed",
        initialTimeout,
      );
    });

    test("does not apply the story's arg types to a decorator's input", async () => {
      const page = await getPage();
      await page.goto(`/iframe.html?id=${Decorated.id}&viewMode=story`);
      await expect(page.locator("legend")).toHaveText(
        "Decorated",
        initialTimeout,
      );
      await expect(page.locator("section")).toContainText("<b>Body</b>");
    });
  });
});
