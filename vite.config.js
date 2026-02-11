import eslintPlugin from "@nabla/vite-plugin-eslint";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [eslintPlugin(), react()],
});
