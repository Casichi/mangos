import { defineConfig } from "vite";

// Configuración de Vite
export default defineConfig({
  // Rutas relativas en el build: el contenido de /dist funciona en cualquier
  // subcarpeta o hosting estático (Netlify, Vercel, GitHub Pages, cPanel...).
  base: "./",

  server: {
    host: "127.0.0.1",
    port: 5173,
  },

  preview: {
    host: "127.0.0.1",
    port: 4173,
  },

  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
