import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";


export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "footer_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Footer": "./src/Footer.jsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3004,
  },
  build: {
    target: "esnext",
  },
});
