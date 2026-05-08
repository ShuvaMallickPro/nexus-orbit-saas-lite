import DefaultTheme from "vitepress/theme";
import "./tailwind.css";
import "./vitepress.css";
import FeatureCard from "./components/FeatureCard.vue";

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.component("FeatureCard", FeatureCard);
  },
};
