---
"@storybook/marko": patch
---

Fix `controllable` args in tests. Before, the component stayed on its first value when used, and could fail to render on the server.
