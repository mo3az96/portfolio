import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://mo3az96.github.io/portfolio/
export default defineConfig({
  plugins: [react()],
  base: "/portfolio/",
});
