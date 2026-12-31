<h1 align="center">
  <!-- Logo -->
  <img src="https://user-images.githubusercontent.com/4985201/120356895-ad781b00-c2b9-11eb-94dc-2eacc348819b.png" alt="Marko & Storybook Logo" height="118"/>
  <br/>
  <br/>
  Storybook for Marko
	<br/>

  <!-- Language -->
  <a href="http://typescriptlang.org">
    <img src="https://img.shields.io/badge/%3C%2F%3E-typescript-blue.svg" alt="TypeScript"/>
  </a>
  <!-- Format -->
  <a href="https://github.com/prettier/prettier">
    <img src="https://img.shields.io/badge/styled_with-prettier-ff69b4.svg" alt="Styled with prettier"/>
  </a>
  <!-- CI -->
  <a href="https://github.com/marko-js/storybook/actions/workflows/ci.yml">
    <img src="https://github.com/marko-js/storybook/actions/workflows/ci.yml/badge.svg" alt="Build status"/>
  </a>
  <!-- NPM Version -->
  <a href="https://npmjs.org/package/@storybook/marko">
    <img src="https://img.shields.io/npm/v/@storybook/marko.svg" alt="NPM Version"/>
  </a>
  <!-- Downloads -->
  <a href="https://npmjs.org/package/@storybook/marko">
    <img src="https://img.shields.io/npm/dm/@storybook/marko.svg" alt="Downloads"/>
  </a>
</h1>

Storybook for Marko is a UI development environment for your Marko components.
With it, you can visualize different states of your UI components and develop them interactively.

<p align="center">
  <img src="https://github.com/storybookjs/storybook/blob/master/media/storybook-intro.gif" alt="Storybook Screenshot"/>
</p>

Storybook runs outside of your app.
So you can develop UI components in isolation without worrying about app specific dependencies and requirements.

## Getting Started

> Version 11 of the `@storybook/marko*` packages is for storybook@11. For storybook@10 use `@storybook/marko@10` with version 6 of `@storybook/marko-vite` or `@storybook/marko-webpack`.

> `@storybook/marko` >= 7 Only supports Marko 5+.
> For Marko 4 support use `@storybook/marko@6`.

Install Storybook with `@storybook/marko` and the framework for your bundler, either `@storybook/marko-vite` or `@storybook/marko-webpack`:

```sh
npm install -D storybook @storybook/marko @storybook/marko-vite
```

The framework uses the `@marko/compiler` of your app, with its `@marko/vite` 7 or `@marko/webpack` 11.

Then name the framework in `.storybook/main.ts`:

```ts
import type { StorybookConfig } from "@storybook/marko-vite";

export default {
  stories: ["../src/**/*.stories.ts"],
  framework: "@storybook/marko-vite",
} satisfies StorybookConfig;
```

Run `npx storybook dev` to open it, and `npx storybook build` to build a static site.

### Upgrading

Version 11 needs at least Node 22.12, `storybook` 11.1.2, `marko` 5.44 or 6.6, and `@marko/compiler` 5.46, with either `vite` 8.4.5 and `@marko/vite` 7, or `@marko/webpack` 11.

First upgrade Marko, with `marko@latest` if your app is on Marko 6. Remove any `overrides` or `resolutions` that hold back an older version:

```sh
npm install marko@m5 @marko/compiler@latest
```

Then run `npx storybook@latest upgrade`, which updates the packages that Storybook itself publishes. Update the others right after it, even if its install failed on their peer dependencies:

```sh
# Vite
npm install -D @storybook/marko@latest @storybook/marko-vite@latest @marko/vite@latest vite@latest

# webpack
npm install -D @storybook/marko@latest @storybook/marko-webpack@latest @marko/webpack@latest
```

The app and its dependencies should share one copy of `marko` and of `@marko/compiler`, which `npm ls marko @marko/compiler` shows. With several, builds fail with errors such as `Unable to access Marko File outside of a compilation`, or `Cannot find module` for a path inside of `@marko/compiler`, or stories fail in the browser with errors such as `(0, x.f) is not a function`.

Yarn keeps the older versions that `yarn.lock` has for your dependencies. Update them with `npx yarn-deduplicate --packages marko @marko/compiler && yarn install` in Yarn 1, or `yarn dedupe marko @marko/compiler` in later versions. For a dependency that brings its own, add an `overrides` or `resolutions` entry.

Tests that import from `@storybook/marko/testing` or `@storybook/marko/dist/…` should import from `@storybook/marko` instead.

If the Vite config of your app has the `@marko/run` plugin, it needs `@marko/run` 0.12 or later.

These packages are ES modules only. In Jest, use Jest 30 and set [`NODE_OPTIONS=--experimental-vm-modules`](https://jestjs.io/docs/ecmascript-modules). If your tests load them with `require()`, also when compiled from `import`, use Jest 30.4 and Node 24.9 or later.

For more information visit: [storybook.js.org](https://storybook.js.org)

## Example Stories

### Basic

Story functions in Marko are expected to return an object with two properties.

1. `component`: the template to render
2. `input`: the `input` to render the template with

```js
// button.stories.js
import Button from "./button.marko";

export const Primary = () => ({
  component: Button,
  input: {
    primary: true,
    label: "Button",
  },
});
```

### Common component for stories

Often a `.stories.js` file will export multiple stories using the same `.marko` template.
To simplify things you can set a `component` property on the [`default export` meta data](https://storybook.js.org/docs/react/writing-stories/introduction#default-export).
This will act as the default `component` to render for each story function.

```js
import Button from "./button.marko";

export default {
  title: "Button",
  component: Button,
};

export const Primary = () => ({
  input: {
    primary: true,
    label: "Button",
  },
});

export const Secondary = () => ({
  input: {
    primary: false,
    label: "Button",
  },
});
```

### Using Args

[Storybooks `args`](https://storybook.js.org/docs/react/writing-stories/args) provide a way to better document, simplify and configure the input passed to your templates.
Each story function will receive `args` as the first parameter, or you can simply export an object with the story meta (including `args`).

```js
import Button from "./button.marko";

export default {
  title: "Button",
  component: Button,
};

// When exporting a function, args are received.
export const Primary = (args) => ({ input: args });
Primary.args = {
  primary: true,
  label: "Button",
};

// Alternatively export an object with args which
// will always render the default exported component.
export const Secondary = {
  args: {
    primary: false,
    label: "Button",
  },
};
```

### Using Decorators

[Storybook `decorators`](https://storybook.js.org/docs/writing-stories/decorators) provide a way to wrap a component with another component to provide context, styling, or additional functionality.

With `@storybook/marko` your decorators _must_ be a function that returns the same signature as the story functions.
The `component` specified in the decorator will be provided a [`renderBody`](https://markojs.com/docs/syntax/#dynamic-body-content) which can be used to render the nested `Story` or another decorator.

```js
import Button from "./button.marko";
import Decorator from "./decorator.marko";

export default {
  title: "Button",
  component: Button,
  decorators: [
    () => ({
      component: Decorator,
      input: {
        // optionally pass some input to the decorator
      },
    }),
  ],
};

export const Primary = {
  args: {
    // ...
  },
};
```

### Typed stories

Storybook's newer story format, [CSF Next](https://storybook.js.org/docs/api/csf/csf-next), types stories from the `Input` of their component. Create the preview with `definePreview`. This one is for an app that has `@storybook/addon-docs` installed:

```ts
// .storybook/preview.ts
import * as addonDocs from "@storybook/addon-docs/preview";
import { definePreview } from "@storybook/marko";

export default definePreview({
  addons: [addonDocs],
});
```

List every addon there that affects stories, including your own. With `definePreview`, listing an addon only in `.storybook/main.ts` won't apply its preview settings.

Story files import this preview, so your tests load it too. That is why it uses `@storybook/addon-docs/preview`, which loads what docs pages need, such as React, only when one is shown. The main entry of that addon and `@storybook/addon-docs/blocks` load it right away, and need a browser.

Then create stories from that preview:

```ts
import { expect } from "storybook/test";

import preview from "../.storybook/preview";
import Button from "./button.marko";

const meta = preview.meta({
  component: Button,
  args: { label: "Button" },
});

export const Primary = meta.story({
  args: { primary: true },
});

// Runs with `@storybook/addon-vitest`, and in Storybook's sidebar.
Primary.test("has its label", async ({ canvas }) => {
  await expect(canvas.getByRole("button")).toHaveTextContent("Button");
});
```

If the `Input` is a union, set the args that tell its members apart in the story along with the rest of that member. Storybook doesn't relate those of the meta to those of the story.

`npx storybook automigrate csf-factories` converts existing stories, and lists addons such as `@storybook/addon-docs` for you. It needs a `.storybook/preview` file, which can be empty. Story files that it skips keep working as they are. Afterwards, check these:

- Import `definePreview` from `@storybook/marko`. The migration imports it from the framework package, which can fail to type check with pnpm.
- If `.storybook/main.js` uses `module.exports`, change it to an ES module with `export default defineMain({ … })`. The build fails with a mix of both.
- If your config names the framework by its folder, such as with `getAbsolutePath`, the migration writes that path into its imports. Import `defineMain` from `@storybook/marko-vite/node` or `@storybook/marko-webpack/node` instead.
- Import `@storybook/addon-docs/preview` as above, and list it as `addonDocs` instead of `addonDocs()`.
- For type checking, change `meta.story((args) => …)` to `meta.story({ render: (args) => … })`. Stories without `args`, such as `meta.story(() => …)`, can stay.
- If a [composite project](https://www.typescriptlang.org/tsconfig/composite.html) reports TS6307, add the preview file, such as `.storybook/preview.ts`, to the `include` of its `tsconfig.json`.
- If TS6059 says that `.storybook/preview.ts` is outside of `rootDir`, keep the `rootDir` in a separate build config that excludes stories and tests. Type check those files with `noEmit` and no `rootDir`.

Stories in the older format keep working next to these, and can be typed with `Meta` and `Story`:

```ts
import type { Meta, Story } from "@storybook/marko";

import Button, { type Input } from "./button.marko";

export default {
  component: Button,
} satisfies Meta<Input>;

export const Primary: Story<Input> = {
  args: { label: "Button", primary: true },
};
```

## Testing

`@storybook/marko` also ships with tools to make loading and rendering your stories in your tests easy! See our [testing documentation](./testing.md) for more details.

## Docs

- [Basics](https://storybook.js.org/docs/marko/get-started/introduction)
- [Configurations](https://storybook.js.org/docs/marko/configure/overview)
- [Addons](https://storybook.js.org/docs/marko/configure/storybook-addons)
