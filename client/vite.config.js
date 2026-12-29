import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
            {
              name: "redux-vendor",
              test: /node_modules\/(@reduxjs\/toolkit|react-redux)\//,
            },
            {
              name: "router-vendor",
              test: /node_modules\/react-router[^/]*\//,
            },
            {
              name: "animation-vendor",
              test: /node_modules\/(framer-motion|gsap|lenis)\//,
            },
          ],
        },
      },
    },
  },
});
