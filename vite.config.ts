import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";

export default defineConfig({
  plugins: [vue(), vuetify({ autoImport: true })],
  server: {
    port: 4000,
    host: true,
    allowedHosts: "https://uk-project-p2q0.onrender.com"
  }
});
