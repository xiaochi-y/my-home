import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite"; // 引入插件

// https://vite.dev/config/
export default defineConfig({
  base: '/my-home/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // 将 @ 指向 src 目录
    },
  },
});
