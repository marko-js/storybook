import {
  definePreview as definePreviewBase,
  type AddonTypes,
  type InferTypes,
  type Meta,
  type MetaInput,
  type MetaTypes,
  type Preview,
  type PreviewAddonEntry,
  type Story,
  type StoryArgs,
  type TypedMetaArgKeys,
  type WithRenderArgs,
} from "storybook/internal/csf";
import type {
  Args,
  ArgsStoryFn,
  DecoratorFunction,
  ProjectAnnotations,
  StoryAnnotations,
} from "storybook/internal/types";

import * as entryPreview from "./entry-preview.ts";
import type { MarkoRenderer, MarkoStoryResult } from "./types.ts";

/**
 * Defines the preview of your Storybook, which `preview.meta()` in story files creates typed stories from.
 *
 * @example
 * ```ts
 * // .storybook/preview.ts
 * import { definePreview } from "@storybook/marko";
 * import * as addonDocs from "@storybook/addon-docs/preview";
 *
 * export default definePreview({ addons: [addonDocs] });
 *
 * // button.stories.ts
 * import preview from "../.storybook/preview";
 * import Button from "./button.marko";
 *
 * const meta = preview.meta({ component: Button });
 * export const Primary = meta.story({ args: { label: "Click me" } });
 * ```
 */
export function definePreview<Addons extends PreviewAddonEntry[] = []>(
  input: { addons?: Addons } & ProjectAnnotations<
    MarkoRenderer & InferTypes<Addons>
  >,
) {
  // Storybook doesn't load the renderer's own preview along with one of these.
  return definePreviewBase({
    ...input,
    addons: [entryPreview, ...(input.addons || [])],
  } as Parameters<typeof definePreviewBase>[0]) as unknown as MarkoPreview<
    MarkoRenderer & InferTypes<Addons>
  >;
}

/** The result of `definePreview`. */
export interface MarkoPreview<T extends AddonTypes> extends Omit<
  Preview<MarkoRenderer & T>,
  "meta" | "type"
> {
  /** Adds types to every meta, eg for an arg that only a decorator reads. */
  type<Added>(): MarkoPreview<T & Added>;
  meta<
    Input extends Args,
    Decorators extends DecoratorFunction<MarkoRenderer & T, any>,
    RenderArgs extends Input & T["args"] = Input & T["args"],
    MetaArgKeys extends PropertyKey = never,
  >(
    meta: {
      component?: Marko.Template<Input>;
      render?: (
        ...params: Parameters<ArgsStoryFn<MarkoRenderer & T, RenderArgs>>
      ) => MarkoStoryResult<Input>;
    } & MetaInput<
      MarkoRenderer & T,
      WithRenderArgs<Input, RenderArgs>,
      Decorators,
      MetaArgKeys
    >,
  ): MarkoMeta<
    Omit<
      MetaTypes<
        MarkoRenderer & T,
        WithRenderArgs<Input, RenderArgs>,
        Decorators,
        MetaArgKeys
      >,
      "component" | "storyResult"
    > &
      MarkoRenderer<Input>,
    MetaArgKeys
  >;
}

/** The result of `preview.meta()`. */
export interface MarkoMeta<
  T extends MarkoRenderer,
  MetaArgKeys extends PropertyKey = never,
> extends Meta<T, MetaArgKeys> {
  /** Creates a story that renders without args. */
  story<
    StoryInput extends
      | (() => MarkoRenderer["storyResult"])
      | (StoryAnnotations<T, T["args"]> & {
          render: () => MarkoRenderer["storyResult"];
        }),
  >(
    story: StoryInput,
  ): Story<
    T,
    StoryInput extends () => MarkoRenderer["storyResult"]
      ? { render: StoryInput }
      : StoryInput
  >;
  /** Creates a story. Args that the meta has are optional. */
  story<
    StoryInput extends StoryAnnotations<
      T,
      T["args"],
      StoryArgs<T["args"], MetaArgKeys>
    >,
  >(
    story: StoryInput,
  ): Story<T, StoryInput>;
  /** Creates a story from the meta alone, once it has every required arg. */
  story(
    ..._args: Partial<T["args"]> extends StoryArgs<T["args"], MetaArgKeys>
      ? []
      : [never]
  ): Story<T, {}>;
  /** Adds types to the stories, eg for an arg that only one of them has. */
  type<Added>(): MarkoMeta<T & Added, TypedMetaArgKeys<MetaArgKeys, Added>>;
}
