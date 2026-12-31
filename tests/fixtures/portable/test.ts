import { render } from "@marko/testing-library";
import { composeStories, setProjectAnnotations } from "@storybook/marko";

import * as clickCount from "../click-count/stories";
import Decorator from "../decorators/decorator.marko";
import * as decorators from "../decorators/stories";

describe("portable stories", () => {
  test("can run a story", async () => {
    const { Default } = composeStories(clickCount);
    await Default.run();
    expect(document.body.querySelector("button")).not.toBeNull();
  });

  test("applies the project annotations", async () => {
    setProjectAnnotations({
      decorators: [
        () => ({ component: Decorator, input: { title: "Global" } }) as any,
      ],
    });
    const { container } = await render(composeStories(decorators).Default);
    expect(container.textContent).toContain("Global");
    expect(container.textContent).toContain("Decorated");
    expect(container.textContent).toContain("Click me");
  });
});
