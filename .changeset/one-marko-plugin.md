---
"@storybook/marko-vite": patch
---

Fix `A template is already its own default export` errors from `@storybook/addon-vitest` in an app whose Vite config has the Marko or `@marko/run` plugin. The Marko plugin was added twice.
