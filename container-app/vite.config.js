import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";


export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "container",
      remotes: {
        header_app: "http://localhost:3001/remoteEntry.js",
        sidebar_app: "http://localhost:3002/remoteEntry.js",
        content_app: "http://localhost:3003/remoteEntry.js",
        footer_app: "http://localhost:3004/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    })
    ,
  ],
  server: {
    port: 3000,
  },
  build: {
    target: "esnext",
  },
});
