# @storybook/marko

## 11.0.0

### Major Changes

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Publish only ES modules, which need Node 22.12, as Storybook does. For Jest 30, set `NODE_OPTIONS=--experimental-vm-modules`; tests that load the packages with `require()` need Jest 30.4 and Node 24.9 or later. The packages no longer export their `dist` files: import `composeStories` and `setProjectAnnotations` from `@storybook/marko`, not from `@storybook/marko/dist/testing-api.js` or similar.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support Storybook 11, which is now required. The versions of these packages now match Storybook's major. `storybook upgrade` does not update them, so update the ones you use along with it.

### Minor Changes

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support [CSF Next](https://storybook.js.org/docs/api/csf/csf-next), Storybook's newer story format:
  
  - `definePreview` from `@storybook/marko` creates a preview whose `preview.meta()` types stories from the `Input` of their component.
  - `defineMain` from `@storybook/marko-vite/node` or `@storybook/marko-webpack/node` types `.storybook/main.ts`.
  - `npx storybook automigrate csf-factories` converts existing stories, and `composeStories` works with both formats.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Publish the types of the `controllable`, `bodyContent` and `"@"` arg types, and allow decorators to return any component without a cast. In exchange, the `input` that a decorator reads from `Story()` is untyped.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve `play` functions:
  
  - They now wait for Marko to update the page after each `userEvent` interaction. Before, a check right after a click could see the old page.
  - `mount(Component, input)` renders another component. Before, it ignored its arguments.
  - `setProjectAnnotations` returns the annotations, so that tests outside of Storybook can wait for updates too, with `beforeAll(annotations.beforeAll)`.

### Patch Changes

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix stories losing `input` whose name starts with `@`, such as `"@title"`.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render the attribute tags of a story in tests as Storybook does. Before, one written as an object could not be looped over with `<for>`.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `bodyContent` args of Class API components rendering the source of a function, a story's `argTypes` applying to the input of its decorators, and decorators dropping a story whose `render` returns no `component`.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `controllable` args in tests. Before, the component stayed on its first value when used, and could fail to render on the server.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Highlight the code of stories.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `setProjectAnnotations` having no effect on `composeStories` and `composeStory`, and `run()` throwing on the stories they return.

- [#17](https://github.com/marko-js/storybook/pull/17) [`a76b352`](https://github.com/marko-js/storybook/commit/a76b352b4e3c51f3b4f16a5ffc3565e4e83c2a6f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render the new component when a story's `render` returns a different one after its args change. Before, the old component was updated with the input of the new one.

## 10.1.2

### Patch Changes

- [#15](https://github.com/marko-js/storybook/pull/15) [`7bb348f`](https://github.com/marko-js/storybook/commit/7bb348f7e818f8feb7e4da2366b29aa0aef9788a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a story inside its decorators in projects without `@storybook/addon-docs`. Only the decorator was shown.

## 10.1.1

### Patch Changes

- [#12](https://github.com/marko-js/storybook/pull/12) [`eacab8a`](https://github.com/marko-js/storybook/commit/eacab8ad1aef92400bc2578304a6fcba0240ae59) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move the repository to [marko-js/storybook](https://github.com/marko-js/storybook).

## 10.1.0

### Minor Changes

- [#48](https://github.com/storybookjs/marko/pull/48) [`3dd1596`](https://github.com/storybookjs/marko/commit/3dd15966355bd940e9e48a79ec81939ea695913d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add first-class support for change handlers

## 10.0.1

### Patch Changes

- [#44](https://github.com/storybookjs/marko/pull/44) [`a966162`](https://github.com/storybookjs/marko/commit/a9661626d95045824d43f3f3c2458e5a2b285489) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow storybook@10 as a peer dependency.

- [#44](https://github.com/storybookjs/marko/pull/44) [`a966162`](https://github.com/storybookjs/marko/commit/a9661626d95045824d43f3f3c2458e5a2b285489) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove @storybook/globals as a dependency.

## 10.0.0

### Major Changes

- [#42](https://github.com/storybookjs/marko/pull/42) [`bff1cd5`](https://github.com/storybookjs/marko/commit/bff1cd50cc76c1d1a1b46e43af62dd31311b677c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade to support storybook 9.

## 9.0.5

### Patch Changes

- [#40](https://github.com/storybookjs/marko/pull/40) [`77d7a19`](https://github.com/storybookjs/marko/commit/77d7a196bcbafdbd31eb36fd9eeea29bd2efd060) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix avoid stubbing testing apis for known tags api components.

## 9.0.4

### Patch Changes

- [#38](https://github.com/storybookjs/marko/pull/38) [`41c9e8c`](https://github.com/storybookjs/marko/commit/41c9e8c874b0b6208a239be9013c2f16b9526d7d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support rendering marko 6 templates.

## 9.0.3

### Patch Changes

- [#36](https://github.com/storybookjs/marko/pull/36) [`0f487c3`](https://github.com/storybookjs/marko/commit/0f487c3007271b9f184c6739cba23052142f52e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade dependencies.

## 9.0.2

### Patch Changes

- [#32](https://github.com/storybookjs/marko/pull/32) [`9ee1c5a`](https://github.com/storybookjs/marko/commit/9ee1c5ac8ade2a05eca3f024eb983799de64a985) Thanks [@svallory](https://github.com/svallory)! - Update depencies across all packages

## 9.0.1

### Patch Changes

- [#30](https://github.com/storybookjs/marko/pull/30) [`346d2cc`](https://github.com/storybookjs/marko/commit/346d2cce85c6dc96a787e93a3fb1e677aa64b1e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Include all built/dist files in export maps.

## 9.0.0

### Major Changes

- [#28](https://github.com/storybookjs/marko/pull/28) [`63aa122`](https://github.com/storybookjs/marko/commit/63aa122c97ecf277fe6ff55be9708c3e44833d56) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade to storybook 8. See https://storybook.js.org/docs/migration-guide for changes

## 8.0.5

### Patch Changes

- [#23](https://github.com/storybookjs/marko/pull/23) [`bf76761`](https://github.com/storybookjs/marko/commit/bf7676120e7ed1c106f663c06f3d5e608e4f4338) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incorrect types for Meta with decorators/loaders

- [#24](https://github.com/storybookjs/marko/pull/24) [`43f6b9e`](https://github.com/storybookjs/marko/commit/43f6b9e318684a4a8edd1109dce39ba37b5eddf6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve types.

## 8.0.4

### Patch Changes

- [#21](https://github.com/storybookjs/marko/pull/21) [`db8c995`](https://github.com/storybookjs/marko/commit/db8c9950ddd13d7355c8181fd923184d079e989c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with decorators in the test api

## 8.0.3

### Patch Changes

- [#19](https://github.com/storybookjs/marko/pull/19) [`7acb618`](https://github.com/storybookjs/marko/commit/7acb618d91d58f1f498dc9ff5e902fc0c0c90565) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with decorators not being applied.

## 8.0.2

### Patch Changes

- [#17](https://github.com/storybookjs/marko/pull/17) [`4b5ea2e`](https://github.com/storybookjs/marko/commit/4b5ea2e6011cd85935762c27c7da71db7da93fcb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade package dependencies.

## 8.0.1

### Patch Changes

- [#12](https://github.com/storybookjs/marko/pull/12) [`3c3b9f1`](https://github.com/storybookjs/marko/commit/3c3b9f10813cf5ed4ec798de1afe8b9de7ffc9b2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Updates dependencies.

## 8.0.0

### Major Changes

- [#7](https://github.com/storybookjs/marko/pull/7) [`80de033`](https://github.com/storybookjs/marko/commit/80de033f646d50ef62e8650d0bf3c34e68c2edcc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade to Storybook 7.

  Note `@storybook/marko/testing` is now exposed via `@storybook/marko` directly.

  See https://storybook.js.org/docs/react/migration-guide
