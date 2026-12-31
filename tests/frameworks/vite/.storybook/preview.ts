import * as addonDocs from "@storybook/addon-docs/preview";
import { definePreview } from "@storybook/marko";

export default definePreview({
  addons: [addonDocs],
  tags: ["autodocs"],
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
});
