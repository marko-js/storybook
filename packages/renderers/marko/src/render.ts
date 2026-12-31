import { UPDATE_STORY_ARGS } from "storybook/internal/core-events";
import type {
  Args,
  ArgsStoryFn,
  RenderContext,
  StoryContext,
} from "storybook/internal/types";
import { addons } from "storybook/preview-api";

import { attrTag } from "./attr-tag.ts";
import type { MarkoRenderer } from "./types.ts";

type Subscriptions = Record<string, (...args: unknown[]) => void>;
const instanceByCanvasElement = new WeakMap<
  MarkoRenderer["canvasElement"],
  Marko.Component
>();
const templateByInstance = new WeakMap<Marko.Component, Marko.Template>();
const subscriptionsByInstance = new WeakMap<Marko.Component, Subscriptions>();

export function renderToCanvas(
  ctx: RenderContext<MarkoRenderer>,
  canvasElement: MarkoRenderer["canvasElement"],
) {
  const config = ctx.storyFn();
  const template = config?.component || ctx.storyContext.component;
  let instance = instanceByCanvasElement.get(canvasElement);
  assertHasTemplate(template, ctx);

  if (
    instance &&
    (ctx.forceRemount ||
      templateByInstance.get(instance) !== template ||
      !(isTagsAPI(template) || instance.state))
  ) {
    instance = undefined;
    cleanup(canvasElement);
  }

  if (isTagsAPI(template)) {
    const input = config.input || {};
    if (instance) {
      (instance as any as Marko.MountedTemplate).update(input);
    } else {
      instance = template.mount(input, canvasElement) as any;
    }
  } else {
    const input: Record<string, unknown> = {};
    const subscriptions: Subscriptions = {};

    for (const key in config.input) {
      const val = config.input[key];
      const eventName = typeof val === "function" && toEventName(key);

      if (eventName) {
        subscriptions[eventName] = val;
      } else {
        input[key] = val;
      }
    }
    if (instance) {
      const activeSubscriptions = subscriptionsByInstance.get(instance)!;
      (instance as any).input = input;
      instance.update();

      for (const eventName in activeSubscriptions) {
        const fn = activeSubscriptions[eventName];
        if (subscriptions[eventName] !== fn) {
          delete activeSubscriptions[eventName];
          instance.removeListener(eventName, fn);
        }
      }

      for (const eventName in subscriptions) {
        const fn = subscriptions[eventName];
        if (activeSubscriptions[eventName] !== fn) {
          activeSubscriptions[eventName] = fn;
          instance.on(eventName, fn);
        }
      }
    } else {
      instance = template
        .renderSync(input)
        .replaceChildrenOf(canvasElement)
        .getComponent();

      for (const eventName in subscriptions) {
        instance.on(eventName, subscriptions[eventName]);
      }
    }

    subscriptionsByInstance.set(instance, subscriptions);
  }

  instanceByCanvasElement.set(canvasElement, instance!);
  templateByInstance.set(instance!, template);
  ctx.showMain();

  return () => cleanup(canvasElement);
}

export const render: ArgsStoryFn<MarkoRenderer> = (args, ctx) => {
  const { component } = ctx;
  assertHasTemplate(component, ctx);

  return { component, input: { ...args } };
};

function isTagsAPI(template: Marko.Template) {
  return !template.renderSync;
}

function assertHasTemplate(
  template: any,
  ctx: { title: string; name: string },
): asserts template is Marko.Template {
  if (!template || !(template.mount || template.renderSync)) {
    throw new Error(
      `Expected a component to be specified in the story: "${ctx.title} > ${ctx.name}".`,
    );
  }
}

function toEventName(method: string) {
  const match = /^on(-)?(.*)$/.exec(method);
  if (match) {
    const [, isDash, eventName] = match;
    return isDash
      ? eventName
      : eventName.charAt(0).toLowerCase() + eventName.slice(1);
  }

  return false;
}

function cleanup(canvasElement: MarkoRenderer["canvasElement"]) {
  const component = instanceByCanvasElement.get(canvasElement);
  if (!component) return;

  component.destroy();
  canvasElement.innerHTML = "";
  instanceByCanvasElement.delete(canvasElement);
  subscriptionsByInstance.delete(component);
}

/**
 * Un-flatten attr tags and add change handlers
 */
export function processInput(
  args: Args,
  ctx: StoryContext,
  template: Marko.Template | undefined,
  prefix = "",
) {
  const input: Record<PropertyKey, any> = {};
  const tagsApi = template && isTagsAPI(template);

  for (const key in args) {
    let path = key;
    let obj = input;
    let i: number;
    // Attr tag nested attributes have been converted to `@foo > @bar > baz` by `entry-preview.ts`
    while (path.startsWith("@") && (i = path.indexOf(" > ")) > 0) {
      obj = obj[path.substring(1, i)] ??= attrTag({});
      path = path.substring(i + 3);
    }

    const attrTagTypes = ctx.argTypes[key]?.["@"];
    if (attrTagTypes && args[key] && !args[key][Symbol.iterator]) {
      // Only Storybook's own page splits attr tags up, tests get them whole.
      obj[path] = attrTag(
        processInput(
          args[key],
          { ...ctx, argTypes: attrTagTypes as StoryContext["argTypes"] },
          template,
          `${prefix}@${key} > `,
        ),
      );
    } else if (
      ctx.argTypes[key]?.bodyContent &&
      typeof args[key] !== "function"
    ) {
      // Normalize body content, unless a custom `render` returned a native body
      const type = ctx.argTypes[key]?.bodyContent;
      if (tagsApi) {
        obj[path] = /* TODO */ args[key];
      } else {
        if (type === "html") obj[path] = (out: any) => out.html(args[key]);
        else obj[path] = (out: any) => out.text(args[key]);
      }
    } else {
      obj[path] = args[key];
    }

    // Add controllable change handlers, except in tests or for input that isn't an
    // arg: nothing applies the change there. The server can't send a function either.
    if (
      ctx.argTypes[key]?.controllable &&
      prefix + key in ctx.args &&
      !args[key + "Change"] &&
      !ctx.parameters.__isPortableStory
    ) {
      obj[path + "Change"] = (v: unknown) => {
        addons.getChannel().emit(UPDATE_STORY_ARGS, {
          storyId: ctx.id,
          updatedArgs: { [prefix + key]: v },
        });
      };
    }
  }

  return input;
}
