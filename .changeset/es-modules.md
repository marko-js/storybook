---
"@storybook/marko": major
"@storybook/marko-vite": major
"@storybook/marko-webpack": major
---

Publish only ES modules, which need Node 22.12, as Storybook does. For Jest 30, set `NODE_OPTIONS=--experimental-vm-modules`; tests that load the packages with `require()` need Jest 30.4 and Node 24.9 or later. The packages no longer export their `dist` files: import `composeStories` and `setProjectAnnotations` from `@storybook/marko`, not from `@storybook/marko/dist/testing-api.js` or similar.
