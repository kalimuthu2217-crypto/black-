import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/black-/", // match your exact GitHub repo name
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});
