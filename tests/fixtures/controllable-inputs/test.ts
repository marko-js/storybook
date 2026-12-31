import { fireEvent, render, screen } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";
import { expect } from "playwright/test";

import { testPage } from "../../test-page";
import * as stories from "./stories";

const { Default, InitialValues, OwnInput } = composeStories(stories);
const initialTimeout = { timeout: 60000 };

describe("controllable-inputs", () => {
  describe(Default.storyName, () => {
    describe("testing", () => {
      test("can render with no initial args", async () => {
        await render(Default);
        expect(screen.getByRole("button", { name: "OFF" })).toBeTruthy();
        const textbox = screen.getByRole("textbox") as HTMLInputElement;
        expect(textbox.value).toBe("");
        expect(Default.args).not.toHaveProperty("value");
        expect(Default.args).not.toHaveProperty("pressed");
        expect(Default.args).not.toHaveProperty("color");
      });
    });

    testPage((getPage) => {
      test("when value arg is unset, typing in input does not sync to args", async () => {
        const page = await getPage();
        const frame = page.frameLocator("#storybook-preview-iframe");
        await page.goto(`/?path=/story/${Default.id}`);
        const storyTextbox = frame.getByRole("textbox");

        await expect(storyTextbox).toHaveValue("", initialTimeout);
        await storyTextbox.fill("hello");
        await expect(storyTextbox).toHaveValue("hello");

        await page.reload();
        await expect(frame.getByRole("textbox")).toHaveValue(
          "",
          initialTimeout,
        );
      });
    });
  });

  describe(InitialValues.storyName, () => {
    describe("testing", () => {
      test("changes when used", async () => {
        await render(InitialValues);
        await fireEvent.click(screen.getByRole("button", { name: "ON" }));
        expect(screen.getByRole("button", { name: "OFF" })).toBeTruthy();
      });
    });

    testPage((getPage) => {
      test("args and display stay in sync when arg is set", async () => {
        const page = await getPage();
        const frame = page.frameLocator("#storybook-preview-iframe");
        await page.goto(`/?path=/story/${InitialValues.id}`);
        await page.getByText("Controls", { exact: true }).click(initialTimeout);
        const panel = page.locator("#storybook-panel-root");
        const controlValue = panel.getByPlaceholder("Edit string...");
        const storyTextbox = frame.getByRole("textbox");

        await expect(storyTextbox).toHaveValue("Marko!", initialTimeout);
        await expect(controlValue).toHaveValue("Marko!");

        await controlValue.fill("updated from control");
        await expect(storyTextbox).toHaveValue("updated from control");

        await storyTextbox.fill("updated from input");
        await expect(controlValue).toHaveValue("updated from input");

        await frame.getByRole("button", { name: "ON", exact: true }).click();
        await expect(
          frame.getByRole("button", { name: "OFF", exact: true }),
        ).toBeVisible();
        await expect(storyTextbox).toHaveValue("updated from input");
      });
    });
  });

  describe(OwnInput.storyName, () => {
    testPage((getPage) => {
      test("changes when used, although its input is not an arg", async () => {
        const page = await getPage();
        await page.goto(`/iframe.html?id=${OwnInput.id}`);
        await page.getByRole("button", { name: "ON" }).click(initialTimeout);
        await expect(page.getByRole("button", { name: "OFF" })).toBeVisible();
      });
    });
  });
});
