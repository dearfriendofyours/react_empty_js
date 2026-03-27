import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Используем новый стандарт
      "@": path.resolve(import.meta.dirname, "./src"),
      "@styles": path.resolve(import.meta.dirname, "./src/styles"),
      "@assets": path.resolve(import.meta.dirname, "./src/assets"),
      "@components": path.resolve(import.meta.dirname, "./src/components"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@styles/helpers/index" as *;`,
      },
    },
  },
});
