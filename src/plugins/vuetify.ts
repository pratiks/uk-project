import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { mdi } from "vuetify/iconsets/mdi";

export const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: "mdi",
    sets: { mdi }
  },
  theme: {
    defaultTheme: "capLight",
    themes: {
      capLight: {
        dark: false,
        colors: {
          background: "#f6f4f0",
          surface: "#ffffff",
          primary: "#0e5d46",
          secondary: "#af6a2f",
          tertiary: "#1b4c7a",
          accent: "#d04e4e",
          info: "#2c7da0",
          success: "#2f7d53",
          warning: "#c77f00",
          error: "#b42318"
        }
      }
    }
  }
});
