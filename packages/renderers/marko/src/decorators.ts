import type {
  Args,
  DecoratorApplicator,
  StoryContext,
} from "storybook/internal/types";
import { sanitizeStoryContextUpdate } from "storybook/preview-api";

import { processInput } from "./render.ts";
import type { MarkoRenderer, MarkoStoryResult } from "./types.ts";

type Context = StoryContext<MarkoRenderer>;
type Result = MarkoStoryResult & {
  [storyComponent]?: MarkoStoryResult["component"];
  [isWrapper]?: true;
};

// Set on what `Story()` returns. Spreading copies it, so a decorator that returns
// a changed copy of its story can be told from one that returns a new wrapper.
const storyComponent = Symbol();
const isWrapper = Symbol();

export const applyDecorators: DecoratorApplicator<MarkoRenderer, Args> = (
  storyFn,
  decorators,
) => {
  const decorated = decorators.reduce(
    (decorated, decorator) =>
      (context: Context): Result => {
        let story: Result | undefined;
        const result: Result = decorator((update) => {
          story = decorated({
            ...context,
            ...sanitizeStoryContextUpdate(update),
          });
          story[storyComponent] = story.component;
          return story;
        }, context);

        if (
          result === story ||
          (storyComponent in result &&
            result[storyComponent] === result.component)
        ) {
          return result;
        }

        const component = result.component || context.component;
        if (component && !component.renderSync) {
          throw new Error(
            "Decorators are not yet supported in Tags API templates",
          );
        }
        const child = finish(story || decorated(context), context);
        return {
          component,
          input: {
            ...result.input,
            renderBody(out: Marko.Out) {
              child.component?.render(child.input || {}, out);
            },
          },
          [isWrapper]: true,
        };
      },
    (context: Context): Result => {
      const story = storyFn(context) as MarkoStoryResult | undefined;
      return { ...story, component: story?.component || context.component };
    },
  );

  return (context: Context) => finish(decorated(context), context);
};

/**
 * Processes the input of a story, but not of a wrapper: that is its own, so the
 * story's `argTypes` don't apply. It runs last as decorators may change the input.
 */
function finish(story: Result, context: Context): MarkoStoryResult {
  return story[isWrapper]
    ? story
    : {
        ...story,
        input: processInput(story.input || {}, context, story.component),
      };
}
