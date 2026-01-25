import { createApp } from "vue";
import App from "./App.vue";
import "./styles.css";
import "@mdi/font/css/materialdesignicons.css";
import { vuetify } from "./plugins/vuetify";

createApp(App).use(vuetify).mount("#app");
