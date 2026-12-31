import type { Args, Canvas, WebRenderer } from "storybook/internal/types";

export interface MarkoRenderer<Input extends Args = any> extends WebRenderer {
  component: Marko.Template<Input>;
  // Storybook sets `T` to the args of a story, which can have more than the
  // `Input`, but not for a decorator, which may return any component. Without
  // `strictNullChecks`, `unknown` extends most types, so this can't test for it.
  storyResult: MarkoStoryResult<
    this extends { T: Args } ? (0 extends 1 & Input ? this["T"] : Input) : any
  >;
  mount<Mounted extends Args>(
    component?: Marko.Template<Mounted>,
    input?: Marko.TemplateInput<Mounted>,
  ): Promise<Canvas>;
}

export interface MarkoStoryResult<Input extends Args = Args> {
  component?: Marko.Template<Input>;
  input?: Marko.TemplateInput<Input>;
}

declare module "storybook/internal/csf" {
  interface InputType {
    /**
     * **_[Marko]_**
     *
     * Indicates that this arg is [controllable](https://markojs.com/docs/explanation/controllable-components#the-controllable-pattern) via a `_Change` handler.
     *
     * For further customization, add a `_Change` argType manually
     */
    controllable?: boolean;
    /**
     * **_[Marko]_**
     *
     * This arg may be passed as an [attribute tag](https://markojs.com/docs/reference/language#attribute-tags).
     *
     * The value acts as `argTypes` for this attribute tag.
     */
    "@"?: Record<string, InputType>;
    /**
     * **_[Marko]_**
     *
     * Pass control text as [content](https://markojs.com/docs/reference/language#tag-content).
     */
    bodyContent?: boolean | "text" | "html";
  }
}
