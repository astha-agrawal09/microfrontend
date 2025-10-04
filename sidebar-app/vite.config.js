import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";


export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "sidebar_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Sidebar": "./src/Sidebar.jsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3002,
  },
  build: {
    target: "esnext",
  },
});
