import type { ProjectAnnotations } from "storybook/internal/types";
import { configure } from "storybook/test";

import type { MarkoRenderer } from "./types.ts";

export { applyDecorators } from "./decorators.ts";
export { render, renderToCanvas } from "./render.ts";

export const beforeAll = () =>
  configure({
    // Marko updates the page after an event, so a `play` function would
    // otherwise continue before it has.
    async asyncWrapper(interact) {
      const result = await interact();
      await new Promise<void>((resolve) => {
        const afterFrame = () => {
          // Jest's jsdom has none.
          if (typeof MessageChannel === "undefined") return resolve();
          const { port1, port2 } = new MessageChannel();
          // The one `@marko/jest` adds has no `close`, and uses `setTimeout`.
          if (!("close" in port1) && "clock" in setTimeout) return resolve();
          port1.onmessage = () => {
            port1.close?.();
            resolve();
          };
          port2.postMessage(0);
        };

        // A hidden page has no frames, and those of fake timers wait for the test.
        if (document.hidden || "clock" in requestAnimationFrame) afterFrame();
        else requestAnimationFrame(afterFrame);
      });
      return result;
    },
  });

export const mount: ProjectAnnotations<MarkoRenderer>["mount"] =
  (context) => async (component, input) => {
    if (component) context.originalStoryFn = () => ({ component, input });
    await context.renderToCanvas();
    return context.canvas;
  };
