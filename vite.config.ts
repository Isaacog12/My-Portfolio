import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";

// The dev server only accepts the exact host passed in at startup (e.g. a
// preview hostname). Localhost is always allowed by Vite.
const allowedDevHost = process.env.DEV_ALLOWED_HOST;

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 8080,
    allowedHosts: allowedDevHost ? [allowedDevHost] : [],
  },
  preview: {
    host: "0.0.0.0",
    port: 4173,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2020",
  },
});
