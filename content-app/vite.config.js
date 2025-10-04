import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";


export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "content_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Content": "./src/Content.jsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3003,
  },
  build: {
    target: "esnext",
  },
});
