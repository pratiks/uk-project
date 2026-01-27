import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";

const port = Number(process.env.PORT) || 4000;

export default defineConfig({
  plugins: [vue(), vuetify({ autoImport: true })],
  server: {
    port: port,
    host: true
  },
  preview: {
    port: port,
    host: "0.0.0.0"
  }
});
