import { composeStories, setProjectAnnotations } from "@storybook/marko";
import { expect } from "playwright/test";
import { waitFor } from "storybook/test";

import { testPage } from "../../test-page";
import * as stories from "./stories";

const annotations = setProjectAnnotations([]);
const { Click, MountOther, SwitchComponent } = composeStories(stories);
const initialTimeout = { timeout: 60000 };

describe("play", () => {
  describe("testing", () => {
    beforeAll(annotations.beforeAll);

    test("sees the update after an interaction", () => Click.run());
    test("can mount another component", () => MountOther.run());

    test("does not need a MessageChannel, which Jest lacks", async () => {
      vi.stubGlobal("MessageChannel", undefined);
      try {
        await waitFor(() => true);
      } finally {
        vi.unstubAllGlobals();
      }
    });

    test.each([false, true])(
      "works with the MessageChannel of `@marko/jest`, faked timers: %s",
      async (fakeTimers) => {
        if (fakeTimers) vi.useFakeTimers();
        vi.stubGlobal(
          "MessageChannel",
          class {
            port1: { onmessage?: () => void } = {};
            port2 = {
              postMessage: () => setTimeout(() => this.port1.onmessage?.()),
            };
          },
        );
        try {
          await waitFor(() => true);
        } finally {
          vi.unstubAllGlobals();
          vi.useRealTimers();
        }
      },
    );

    test("does not wait for faked timers", async () => {
      vi.useFakeTimers();
      try {
        await waitFor(() => true);
      } finally {
        vi.useRealTimers();
      }
    });
  });

  testPage((getPage) => {
    test("sees the update after an interaction", async () => {
      const page = await getPage();
      await page.goto(`/iframe.html?id=${Click.id}`);
      await expect(page.getByText("Count: 1")).toBeVisible(initialTimeout);
    });

    test("can mount another component", async () => {
      const page = await getPage();
      await page.goto(`/iframe.html?id=${MountOther.id}`);
      await expect(page.getByRole("button", { name: "Mounted" })).toBeVisible(
        initialTimeout,
      );
    });

    test("can switch component when its args change", async () => {
      const page = await getPage();
      const frame = page.frameLocator("#storybook-preview-iframe");
      await page.goto(`/?path=/story/${SwitchComponent.id}`);
      await expect(frame.getByText("Click me!")).toBeVisible(initialTimeout);

      await page.getByRole("spinbutton").fill("1");
      await expect(frame.getByText("Switched")).toBeVisible();
      await expect(frame.getByText("Click me!")).toBeHidden();

      await page.getByRole("spinbutton").fill("0");
      await expect(frame.getByText("Click me!")).toBeVisible();
    });
  });
});
