---
"@storybook/marko": minor
"@storybook/marko-vite": minor
"@storybook/marko-webpack": minor
---

Support [CSF Next](https://storybook.js.org/docs/api/csf/csf-next), Storybook's newer story format:

- `definePreview` from `@storybook/marko` creates a preview whose `preview.meta()` types stories from the `Input` of their component.
- `defineMain` from `@storybook/marko-vite/node` or `@storybook/marko-webpack/node` types `.storybook/main.ts`.
- `npx storybook automigrate csf-factories` converts existing stories, and `composeStories` works with both formats.
