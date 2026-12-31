---
"@storybook/marko": minor
---

Improve `play` functions:

- They now wait for Marko to update the page after each `userEvent` interaction. Before, a check right after a click could see the old page.
- `mount(Component, input)` renders another component. Before, it ignored its arguments.
- `setProjectAnnotations` returns the annotations, so that tests outside of Storybook can wait for updates too, with `beforeAll(annotations.beforeAll)`.
